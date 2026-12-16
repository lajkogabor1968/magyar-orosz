package hu.lajkogabor.tanmuhely;
import android.app.*;
import android.content.*;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Build;
import androidx.annotation.RequiresApi;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import java.text.SimpleDateFormat;
import java.util.Calendar;
import java.util.Locale;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.UUID;
import androidx.activity.ComponentActivity;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import android.graphics.drawable.GradientDrawable;
import android.text.InputType;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import java.text.Normalizer;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import org.json.*;

public class MainActivity extends ComponentActivity {
 static final String HOST="lajkogabor1968.github.io";
 static final String LANG="https://"+HOST+"/magyar-orosz/";
 static final String CULT="https://"+HOST+"/magyar-kulturalis-ismeretek/";
 static final String SHARED_CATALOG_PATH="tananyag-utvonalak.html";
 static final String COURSE_MAP_PATH="tanulasi-terkep.html";
 static final String STARTER_PATH="kezdes.html";
 static final String START_WITH_ANNA="Начать с Анной";
 static final String SHARED_CATALOG_LABEL="Онлайн-каталог · Közös tananyagútvonalak";
 static final int GREEN=Color.rgb(23,110,97);
 LinearLayout root; FrameLayout body; WebView web; SharedPreferences prefs; boolean home=true; String failedUrl=""; String panel="home"; ProgressBar loading; LinearLayout errorPanel;
 String retryFromOffline=""; String requestedLesson="";
 TextToSpeech tts; boolean speechReady=false;
 String listeningUtterance="";
 Runnable listeningDone, listeningFailed, listeningTimeout, listeningStopped;
 static final String LISTEN_START="Сначала прослушайте фразу до конца. · Előbb hallgasd végig a mondatot.";
 static final String BACKUP_SCHEMA="hu.lajkogabor.tanmuhely.backup";
 static final int BACKUP_LIMIT=2*1024*1024;
 final ExecutorService io=Executors.newSingleThreadExecutor();
 final ActivityResultLauncher<String> createBackup=registerForActivityResult(new ActivityResultContracts.CreateDocument("application/json"),uri->{if(uri!=null)exportBackup(uri);});
 final ActivityResultLauncher<String[]> chooseBackup=registerForActivityResult(new ActivityResultContracts.OpenDocument(),uri->{if(uri!=null)importBackup(uri);});

 void initSpeech(){
  tts=new TextToSpeech(this,status->timer.post(()->{
   if(isFinishing()||isDestroyed()||tts==null)return;
   speechReady=status==TextToSpeech.SUCCESS;
   if(speechReady)tts.setOnUtteranceProgressListener(new UtteranceProgressListener(){
    @Override public void onStart(String id){}
    @Override public void onDone(String id){timer.post(()->finishListeningAudio(id,true));}
    @Override public void onError(String id){timer.post(()->finishListeningAudio(id,false));}
    @Override public void onStop(String id,boolean interrupted){timer.post(()->finishListeningAudio(id,false));}
   });
  }));
 }
 void cancelListeningAudio(){
  listeningUtterance="";
  listeningDone=null;listeningFailed=null;listeningStopped=null;
  if(listeningTimeout!=null)timer.removeCallbacks(listeningTimeout);
  listeningTimeout=null;
 }
 void finishListeningAudio(String id,boolean completed){
  if(listeningUtterance.isEmpty()||!listeningUtterance.equals(id))return;
  Runnable report=completed?listeningDone:listeningFailed;
  cancelListeningAudio();
  if(report!=null&&foreground&&panel.equals("listening"))report.run();
 }

 void speakHungarian(String value,float rate){
  if(value.trim().isEmpty())return;
  cancelListeningAudio();
  if(!speechReady||tts==null){Toast.makeText(this,"Синтез речи пока недоступен. Проверьте настройки Android.",Toast.LENGTH_LONG).show();return;}
  Locale hu=new Locale("hu","HU");
  if(tts.setLanguage(hu)<TextToSpeech.LANG_AVAILABLE){new AlertDialog.Builder(this).setTitle("Венгерское произношение").setMessage("Установите венгерский голос в настройках синтеза речи Android.").setPositiveButton("Установить голос",(d,w)->{try{startActivity(new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA));}catch(Exception e){Toast.makeText(this,"Откройте настройки синтеза речи Android.",Toast.LENGTH_LONG).show();}}).setNegativeButton("Отмена",null).show();return;}
  tts.setSpeechRate(rate);int result=tts.speak(value,TextToSpeech.QUEUE_FLUSH,null,"hu-"+SystemClock.elapsedRealtime());
  if(result==TextToSpeech.ERROR)Toast.makeText(this,"Не удалось воспроизвести звук.",Toast.LENGTH_LONG).show();
 }
 void stopAudio(){
  Runnable stopped=listeningStopped;
  cancelListeningAudio();
  if(stopped!=null)stopped.run();
  if(tts!=null)tts.stop();
  if(web!=null&&web.getParent()==body){
   web.evaluateJavascript("(function(){document.querySelectorAll('audio,video').forEach(function(e){e.pause();});if(window.speechSynthesis)window.speechSynthesis.cancel();})()",null);
  }
 }
 void pronunciation(LinearLayout l,String hu){
  button(l,"▶ Слушать · Meghallgatás",()->speakHungarian(hu,1f));
  button(l,"▶ Медленнее · Lassabban",()->speakHungarian(hu,0.8f));
  button(l,"■ Остановить · Leállítás",()->stopAudio());
 }
 final Handler timer=new Handler(Looper.getMainLooper());
 long started=0; String activeDate=""; boolean foreground=false;
 final Runnable tick=new Runnable(){public void run(){flushStudy();if(started>0)timer.postDelayed(this,15000);}};
 String dayKey(Calendar day){return new SimpleDateFormat("yyyy-MM-dd",Locale.US).format(day.getTime());}
 String today(){return dayKey(Calendar.getInstance());}
 long studySeconds(String day){return prefs.getLong("study-ms-"+day,0L)/1000L;}
 int goal(){return prefs.getInt("daily-goal",15);}
 int weeklyGoal(){int n=prefs.getInt("weekly-goal",60);return n==30||n==60||n==90||n==120||n==150?n:60;}
 long weekSeconds(){Calendar day=Calendar.getInstance();long sum=0;for(int i=0;i<7;i++){sum+=studySeconds(dayKey(day));day.add(Calendar.DAY_OF_YEAR,-1);}return sum;}
 boolean isOfflineStudy(){return panel.equals("offline-line")||panel.equals("offline-quiz")||panel.equals("review")||panel.equals("writing")||panel.equals("mistake-practice")||panel.equals("listening")||panel.equals("sentence-practice")||panel.equals("speaking-practice")||panel.equals("dialogue-practice")||panel.equals("reader")||panel.equals("listening-reader");}
 void startStudy(){if(!foreground||started>0||(!isOfflineStudy()&&(home||!failedUrl.isEmpty())))return;activeDate=today();started=SystemClock.elapsedRealtime();timer.postDelayed(tick,15000);}
 void flushStudy(){if(started==0)return;long now=SystemClock.elapsedRealtime();long delta=Math.max(0,now-started);String key="study-ms-"+activeDate;prefs.edit().putLong(key,prefs.getLong(key,0L)+delta).apply();started=now;activeDate=today();}
 void stopStudy(){flushStudy();started=0;timer.removeCallbacks(tick);}
 int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}
 boolean darkMode(){return prefs.getInt("dark-mode",0)==1;}
 int pageColor(){return darkMode()?0xFF142522:Color.WHITE;}
 int ink(){return darkMode()?0xFFF0F7F4:Color.rgb(28,53,49);}
 int mutedInk(){return darkMode()?0xFFC0D6CE:0xFF536B64;}
 void styleInput(EditText e){e.setTextColor(ink());e.setHintTextColor(mutedInk());e.setBackgroundTintList(android.content.res.ColorStateList.valueOf(mutedInk()));}
 int textPercent(){int n=prefs.getInt("text-percent",100);return n==115||n==130? n:100;}
 float readable(float sp){return sp*textPercent()/100f;}
 void applyWebText(){if(web!=null){float system=getResources().getConfiguration().fontScale;web.getSettings().setTextZoom(Math.max(80,Math.min(250,Math.round(textPercent()*system))));}}
 @Override public void onCreate(Bundle b){
  super.onCreate(b); getOnBackPressedDispatcher().addCallback(this,new OnBackPressedCallback(true){@Override public void handleOnBackPressed(){back();}}); prefs=getSharedPreferences("tanmuhely",MODE_PRIVATE);initSpeech();
  root=new LinearLayout(this);root.setOrientation(LinearLayout.VERTICAL);root.setBackgroundColor(pageColor());
  root.setOnApplyWindowInsetsListener((v,i)->{v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());return i;});
  LinearLayout bar=new LinearLayout(this);bar.setGravity(Gravity.CENTER_VERTICAL);bar.setBackgroundColor(GREEN);
  tool(bar,"‹","Назад",()->back());tool(bar,"⌂","Главная",()->home());
  TextView title=new TextView(this);title.setText(R.string.toolbar_title);title.setTextColor(Color.WHITE);title.setTextSize(18);title.setSingleLine(true);title.setEllipsize(android.text.TextUtils.TruncateAt.END);title.setGravity(Gravity.CENTER);
  bar.addView(title,new LinearLayout.LayoutParams(0,dp(56),1));
  tool(bar,"↻","Обновить",()->{if(!home){if(!failedUrl.isEmpty())open(failedUrl);else if(web!=null)web.reload();}});tool(bar,"☆","Закладка",()->saveBookmark());tool(bar,"■","Остановить звук · Hang leállítása",()->stopAudio());
  root.addView(bar);loading=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);loading.setMax(100);loading.setVisibility(View.GONE);root.addView(loading,new LinearLayout.LayoutParams(-1,dp(3)));body=new FrameLayout(this);root.addView(body,new LinearLayout.LayoutParams(-1,0,1));setContentView(root);root.requestApplyInsets();
  if(b!=null && safe(Uri.parse(b.getString("url",""))))open(b.getString("url"));else if(!prefs.getBoolean("intro-seen",false)&&prefs.getAll().isEmpty())welcome();else home();
 }
 void tool(LinearLayout bar,String t,String d,Runnable r){Button x=new Button(this);x.setText(t);x.setTextSize(22);x.setPadding(0,0,0,0);x.setMinWidth(0);x.setMinimumWidth(0);x.setTextColor(Color.WHITE);x.setBackgroundColor(Color.TRANSPARENT);x.setContentDescription(d);x.setOnClickListener(v->r.run());bar.addView(x,new LinearLayout.LayoutParams(dp(48),dp(56)));}
 TextView label(String t,int size){TextView x=new TextView(this);x.setText(t);x.setTextSize(readable(size));x.setTextColor(ink());x.setPadding(0,dp(8),0,dp(8));return x;}
 Button button(LinearLayout l,String t,Runnable r){Button x=new Button(this);x.setText(t);x.setAllCaps(false);x.setTextSize(readable(17));x.setMinHeight(dp(58));x.setGravity(Gravity.CENTER);x.setTextColor(android.content.res.ColorStateList.valueOf(darkMode()?0xFFE0F4E9:0xFF174E45));x.setPadding(dp(16),dp(12),dp(16),dp(12));GradientDrawable bg=new GradientDrawable();bg.setColor(darkMode()?0xFF24443C:0xFFEBF6F1);bg.setCornerRadius(dp(14));bg.setStroke(dp(1),darkMode()?0xFF527E70:0xFFC5DCD2);x.setBackground(new android.graphics.drawable.RippleDrawable(android.content.res.ColorStateList.valueOf(darkMode()?0x44B1E2D0:0x33176e61),bg,null));x.setOnClickListener(v->r.run());LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(-1,-2);lp.bottomMargin=dp(10);l.addView(x,lp);return x;}
 void primaryButton(LinearLayout l,String text,Runnable action){
  Button b=button(l,text,action);b.setTextColor(Color.WHITE);
  GradientDrawable bg=new GradientDrawable();bg.setColor(0xFF176E61);bg.setCornerRadius(dp(14));
  b.setBackground(new android.graphics.drawable.RippleDrawable(android.content.res.ColorStateList.valueOf(0x40FFFFFF),bg,null));
 }
 LinearLayout screen(){cancelListeningAudio();if(tts!=null)tts.stop();root.setBackgroundColor(pageColor());body.removeAllViews();ScrollView s=new ScrollView(this);s.setBackgroundColor(pageColor());s.setFillViewport(true);LinearLayout l=new LinearLayout(this);l.setOrientation(LinearLayout.VERTICAL);l.setPadding(dp(20),dp(18),dp(20),dp(24));s.addView(l);body.addView(s);return l;}
 void finishIntro(String level){
  SharedPreferences.Editor edit=prefs.edit().putBoolean("intro-seen",true);
  if(!level.isEmpty())edit.putString("preferred-level",level);edit.apply();home();
 }
 void startWithAnna(){finishIntro("A1");open(LANG+STARTER_PATH);}
 void welcome(){
  stopStudy();stopAudio();home=true;panel="welcome";LinearLayout l=screen();
  l.addView(label("Magyarul tanulok",30));l.addView(label("Добро пожаловать! · Üdvözlünk!",23));
  l.addView(label("Учите венгерский для жизни, работы и общения в Венгрии. Русский перевод поможет, когда он нужен.",18));
  l.addView(label("Никогда не учили венгерский? Анна проведёт вас от первых фраз до урока A1. Регистрация и тест не нужны.",16));
  primaryButton(l,START_WITH_ANNA,()->startWithAnna());
  button(l,"Первое упражнение · Első feladat",()->introExercise());
  button(l,"Выбрать уровень · Szintválasztás",()->introLevels());
  button(l,"Пропустить · Kihagyás",()->finishIntro(""));
 }
 void introLevels(){
  stopStudy();home=true;panel="intro-levels";LinearLayout l=screen();
  l.addView(label("Выберите уровень · Szintválasztás",25));
  l.addView(label("Это ваш выбор, а не результат теста. Его можно изменить в настройках.",16));
  String[] levels={"A1","A2","B1","B2"},labels={"A1 · Начинаю с нуля","A2 · Понимаю простые фразы","B1 · Общаюсь в знакомых ситуациях","B2 · Хочу говорить свободнее"};
  for(int i=0;i<levels.length;i++){final String level=levels[i];button(l,labels[i],()->finishIntro(level));}
  button(l,"Не знаю свой уровень · Szintfelmérő",()->{finishIntro("");open(LANG+"szintfelmero.html");});
  button(l,"← Назад · Vissza",()->welcome());
 }
 void introExercise(){
  stopStudy();home=true;panel="intro-exercise";LinearLayout l=screen();
  l.addView(label("Первый шаг · Első lépés",25));l.addView(label("Jó napot kívánok!",28));pronunciation(l,"Jó napot kívánok!");
  l.addView(label("Как переводится это приветствие?",19));
  LinearLayout options=new LinearLayout(this);options.setOrientation(LinearLayout.VERTICAL);l.addView(options);
  TextView feedback=label("",18);l.addView(feedback);
  button(options,"До свидания!",()->feedback.setText("Попробуйте ещё раз. Это приветствие, а не прощание."));
  button(options,"Добрый день!",()->{
   options.removeAllViews();feedback.setText("✓ Верно! Jó napot kívánok! — Добрый день!");
   button(options,"Продолжить · Tovább",()->introLevels());
  });
  button(options,"Спасибо!",()->feedback.setText("Попробуйте ещё раз. Это приветствие."));
  button(l,"Пропустить · Kihagyás",()->finishIntro(""));
 }
 boolean validLevel(String level){return level.equals("A1")||level.equals("A2")||level.equals("B1")||level.equals("B2");}
 void home(){
  stopStudy();stopAudio();failedUrl="";if(web!=null){web.stopLoading();web.onPause();} home=true;panel="home";loading.setVisibility(View.GONE);
  LinearLayout l=screen();l.addView(label("Magyarul tanulok",30));l.addView(label("Венгерский язык и культура",20));
  String selected=prefs.getString("preferred-level",""),last=prefs.getString("last","");
  if(isResumeLesson(Uri.parse(last)))primaryButton(l,"Продолжить обучение · Folytatás",()->open(last));
  else if(!validLevel(selected)||"A1".equals(selected))primaryButton(l,START_WITH_ANNA,()->startWithAnna());
  l.addView(label("Сегодня: "+studySeconds(today())/60+" / "+goal()+" мин.",17));ProgressBar daily=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);daily.setMax(goal()*60);daily.setProgress((int)Math.min(goal()*60,studySeconds(today())));l.addView(daily);
  button(l,"Что учить сегодня? · Mai ajánlás",()->dailyPlan());
  if(validLevel(selected))button(l,"Мой уровень · "+selected,()->open(LANG+"?level="+selected));
  l.addView(label("Учебные материалы · Tananyag",19));
  button(l,"Magyar nyelv · Венгерский язык A1–B2",()->languageMenu());
  button(l,"Kulturális ismeretek · Культура Венгрии",()->cultureMenu());
  l.addView(label("Практика и личные материалы · Gyakorlás",19));
  button(l,"Тренировка навыков · Készségfejlesztés",()->skillsMenu());
  button(l,"Мои результаты · Fejlődési napló",()->progressMenu());
  button(l,"Мои материалы · Saját eszközeim",()->personalMenu());
  button(l,"Помощь и настройки · Súgó és beállítások",()->settingsMenu());
 }
 void skillsMenu(){
  stopStudy();stopAudio();home=true;panel="skills";LinearLayout l=screen();
  l.addView(label("Тренировка навыков · Készségfejlesztés",25));
  l.addView(label("Выберите навык, который хотите потренировать. Эти упражнения можно выполнять без сети, если установлен офлайн-голос для озвучивания.",16));
  button(l,"Без интернета · Offline leckék",()->offlineMenu(""));
  button(l,"Аудирование · Hallásértés",()->listeningMenu());
  button(l,"Составление предложений · Mondatalkotás",()->sentenceMenu());
  button(l,"Разговорная практика · Beszédgyakorlás",()->speakingMenu());
  button(l,"Мой словарь · Saját szótár",()->vocabMenu());
  button(l,"Работа над ошибками ("+mistakeCount()+") · Hibajavítás",()->mistakeMenu());
  button(l,"← Главная",()->home());
 }
 void personalMenu(){
  stopStudy();stopAudio();home=true;panel="personal";LinearLayout l=screen();
  l.addView(label("Мои материалы · Saját eszközeim",25));
  button(l,"Мой словарь · Saját szótár",()->vocabMenu());
  button(l,"Kedvencek · Закладки",()->bookmarks());
  button(l,"Jegyzeteim · Мои заметки",()->notes());
  button(l,"Моя практика · Napi cél",()->studyMenu());
  button(l,"Мои результаты · Fejlődési napló",()->progressMenu());
  button(l,"← Главная",()->home());
 }
 void settingsMenu(){
  stopStudy();stopAudio();home=true;panel="settings";LinearLayout l=screen();
  l.addView(label("Помощь и настройки · Súgó és beállítások",25));
  button(l,"Помощь · Súgó",()->help());
  button(l,"Мой уровень · Szintválasztás",()->introLevels());
  button(l,"Размер текста · Betűméret",()->readingSettings());
  button(l,"Оформление · Megjelenés",()->appearanceMenu());
  button(l,"Знакомство с приложением · Bemutató",()->welcome());
  button(l,"Конфиденциальность · Adatvédelem",()->privacy());
  button(l,"Сообщить о проблеме · Hibabejelentés",()->feedbackMenu());
  button(l,"Резервная копия · Biztonsági mentés",()->backupMenu());
  l.addView(label("Данные на устройстве · Helyi adatok",19));
  l.addView(label("Удаление необратимо. Сначала сохраните резервную копию личных материалов.",16));
  button(l,"Adatok törlése · Удалить локальные данные",()->new AlertDialog.Builder(this).setMessage("Удалить прогресс, заметки и закладки на этом устройстве?").setNegativeButton("Отмена",null).setPositiveButton("Удалить",(d,w)->{stopStudy();prefs.edit().clear().apply();WebStorage.getInstance().deleteAllData();CookieManager.getInstance().removeAllCookies(null);if(web!=null){web.clearCache(true);web.clearHistory();body.removeView(web);web.destroy();web=null;}home();}).show());
  button(l,"← Главная",()->home());
 }
 void appearanceMenu(){
  stopStudy();stopAudio();home=true;panel="appearance";LinearLayout l=screen();
  l.addView(label("Оформление · Megjelenés",25));
  l.addView(label(darkMode()?"Тема: тёмная":"Тема: светлая",18));
  button(l,"Светлая · Világos",()->{prefs.edit().putInt("dark-mode",0).apply();appearanceMenu();}).setEnabled(darkMode());
  button(l,"Тёмная · Sötét",()->{prefs.edit().putInt("dark-mode",1).apply();appearanceMenu();}).setEnabled(!darkMode());
  l.addView(label("Цвета меняются в локальных разделах. Онлайн-уроки и системные окна сохраняют своё оформление.",16));
  l.addView(label("Szeretnék magyarul tanulni.",24));l.addView(label("Я хотел бы изучать венгерский язык.",18));
  button(l,"Размер текста · Betűméret",()->readingSettings());
  button(l,"← Настройки · Beállítások",()->settingsMenu());
 }
 void readingSettings(){
  stopStudy();stopAudio();home=true;panel="reading-settings";LinearLayout l=screen();
  l.addView(label("Размер текста · Betűméret",25));
  l.addView(label("Текущий размер: "+textPercent()+"%",18));
  l.addView(label("Выберите удобный размер текста. Настройка сохраняется на устройстве.",16));
  for(int size:new int[]{100,115,130}){
   String name=size==100?"Обычный · Normál":size==115?"Крупный · Nagy":"Очень крупный · Extra nagy";
   Button choice=button(l,name+" ("+size+"%)",()->{prefs.edit().putInt("text-percent",size).apply();applyWebText();readingSettings();});
   choice.setEnabled(size!=textPercent());
  }
  l.addView(label("Пример · Minta",18));
  l.addView(label("Szeretnék magyarul tanulni.",24));
  l.addView(label("Я хотел бы изучать венгерский язык.",18));
  l.addView(label("Масштаб применяется к локальным упражнениям и тексту веб-уроков. Некоторые элементы сайтов могут иметь фиксированный размер.",14));
  button(l,"← Настройки · Beállítások",()->settingsMenu());
 }
 void languageMenu(){
  stopStudy();if(web!=null){web.stopLoading();web.onPause();} home=true;panel="language";loading.setVisibility(View.GONE);
  LinearLayout l=screen();l.addView(label("Magyar nyelv · Венгерский язык",25));
  String previous=prefs.getString("last-language","");if(isResumeLesson(Uri.parse(previous)))button(l,"Folytatás · Продолжить урок",()->open(previous));
  button(l,"Все уроки · A1–B2",()->open(LANG));
  button(l,"Szintfelmérő · Определение уровня",()->open(LANG+"szintfelmero.html"));
  button(l,"A1 · Начальный",()->open(LANG+"?level=A1"));
  button(l,"A2 · Базовый",()->open(LANG+"?level=A2"));
  button(l,"B1 · Средний",()->open(LANG+"?level=B1"));
  button(l,"B2 · Выше среднего",()->open(LANG+"?level=B2"));
  sharedCatalogButton(l);
  button(l,"← Главная",()->home());
 }
 void cultureMenu(){
  stopStudy();if(web!=null){web.stopLoading();web.onPause();} home=true;panel="culture";loading.setVisibility(View.GONE);
  LinearLayout l=screen();l.addView(label("Kulturális ismeretek",25));l.addView(label("Культура Венгрии",20));
  String previous=prefs.getString("last-culture","");if(safe(Uri.parse(previous)))button(l,"Продолжить · Folytatás",()->open(previous));
  button(l,"Темы · Tananyag",()->open(CULT+"#/"));
  button(l,"Все вопросы · Kérdések",()->open(CULT+"#/all"));
  button(l,"Свой тест · Gyakorlóteszt",()->open(CULT+"#/custom"));
  button(l,"Итоговый тест · Próbavizsga",()->open(CULT+"#/final"));
  sharedCatalogButton(l);
  l.addView(label("Учебный материал для самостоятельной подготовки. Это не официальный экзамен.",14));
  button(l,"← Главная",()->home());
 }
 void sharedCatalogButton(LinearLayout l){button(l,SHARED_CATALOG_LABEL,()->open(LANG+SHARED_CATALOG_PATH));}
 boolean isSharedCatalog(Uri uri){return safe(uri)&&("/magyar-orosz/"+SHARED_CATALOG_PATH).equals(uri.getPath());}
 boolean isCourseMap(Uri uri){return safe(uri)&&("/magyar-orosz/"+COURSE_MAP_PATH).equals(uri.getPath());}
 // The catalogue and route map are navigation, not a lesson or study time.
 boolean isStudyPage(Uri uri){return safe(uri)&&!isSharedCatalog(uri)&&!isCourseMap(uri);}
 boolean isResumeLesson(Uri uri){
  if(!isStudyPage(uri))return false;
  String path=uri.getPath();
  return !"/magyar-orosz/hangparok.html".equals(path)&&!"/magyar-orosz/mondatiras.html".equals(path);
 }

 void help(){
  panel="help";LinearLayout l=screen();l.addView(label("Помощь · Súgó",26));
  l.addView(label("1. Выберите уровень A1–B2 или пройдите тест.\n2. Слушайте венгерские фразы и открывайте перевод, когда он доступен.\n3. Выполняйте задания и проверяйте ответы.\n4. Нажмите ☆, чтобы сохранить страницу.\n5. Нажмите ↻ для обновления урока. Для онлайн-уроков нужен интернет.",17));
  l.addView(label("Тесты помогают учиться, но не заменяют официальный экзамен. Заметки и закладки сохраняются на этом устройстве.",15));
  button(l,"Конфиденциальность · Adatvédelem",()->privacy());
  button(l,"Сообщить о проблеме · Hibabejelentés",()->feedbackMenu());
  button(l,"← Главная",()->home());
 }
 void feedbackMenu(){
  stopStudy();home=true;panel="feedback";LinearLayout l=screen();
  l.addView(label("Сообщить о проблеме · Hibabejelentés",25));
  l.addView(label("Опишите проблему. Приложение подготовит текст, который вы сможете отправить выбранным способом. Ничего не отправляется автоматически. Не указывайте пароли, банковские данные или документы.",16));
  String[] categories={"Ошибка в переводе / Fordítás","Звук / Hang","Урок или задание / Lecke","Работа приложения / Alkalmazás","Предложение / Javaslat"};
  Spinner type=new Spinner(this);ArrayAdapter<String> adapter=new ArrayAdapter<>(this,android.R.layout.simple_spinner_item,categories);adapter.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);type.setAdapter(adapter);type.setContentDescription("Тип проблемы");l.addView(type);
  EditText description=new EditText(this);description.setTextSize(readable(17));styleInput(description);description.setHint("Что произошло?");description.setMinLines(4);description.setGravity(Gravity.TOP);description.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_MULTI_LINE);description.setFilters(new android.text.InputFilter[]{new android.text.InputFilter.LengthFilter(2000)});l.addView(description);
  CheckBox includePage=new CheckBox(this);includePage.setText("Добавить адрес последнего урока");includePage.setChecked(false);l.addView(includePage);
  button(l,"Подготовить сообщение · Jelentés készítése",()->{
   String message=description.getText().toString().trim();if(message.isEmpty()){description.setError("Опишите проблему");return;}
   String version="";try{version=getPackageManager().getPackageInfo(getPackageName(),0).versionName;}catch(Exception ignored){}
   String page=prefs.getString("last","");
   String report="Tanműhely — "+categories[type.getSelectedItemPosition()]+"\nВерсия приложения: "+version+"\nAndroid API: "+Build.VERSION.SDK_INT+"\n\n"+message;
   if(includePage.isChecked()&&safe(Uri.parse(page))){Uri u=Uri.parse(page);report+="\nУрок: "+u.getScheme()+"://"+u.getHost()+u.getPath();}
   final String prepared=report;
   new AlertDialog.Builder(this).setTitle("Проверьте сообщение").setMessage(prepared).setNegativeButton("Назад",null).setNeutralButton("Копировать",(d,w)->{android.content.ClipboardManager clipboard=(android.content.ClipboardManager)getSystemService(CLIPBOARD_SERVICE);if(clipboard!=null){clipboard.setPrimaryClip(ClipData.newPlainText("Tanműhely",prepared));Toast.makeText(this,"Скопировано",Toast.LENGTH_SHORT).show();}}).setPositiveButton("Поделиться",(d,w)->{Intent send=new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_SUBJECT,"Tanműhely – обратная связь").putExtra(Intent.EXTRA_TEXT,prepared);try{startActivity(Intent.createChooser(send,"Поделиться сообщением"));}catch(Exception e){Toast.makeText(this,"Нет доступного приложения для отправки.",Toast.LENGTH_LONG).show();}}).show();
  });
  button(l,"← Помощь · Súgó",()->help());
 }
 void privacy(){
  panel="privacy";LinearLayout l=screen();l.addView(label("Конфиденциальность · Adatvédelem",24));
  l.addView(label("Заметки, словарь, закладки, цель и время занятий хранятся на устройстве. Для обучения не требуется аккаунт в приложении. Онлайн-уроки и некоторые аудиофайлы загружаются с веб-сайтов, которым для соединения передаются технические данные, например IP-адрес. В пользовательском словаре используется выбранный в Android голосовой сервис. Файл резервной копии сохраняется только туда, куда вы его поместили. Локальные данные можно удалить в разделе «Помощь и настройки».",16));
  l.addView(label("A jegyzetek, a szótár, a könyvjelzők, a napi cél és a tanulási idő a készüléken maradnak. A tanuláshoz nem kell alkalmazásfiók. Az online leckék és egyes hanganyagok szolgáltatói a kapcsolódáshoz technikai adatokat, például IP-címet kapnak. A saját szótár az Androidban választott felolvasót használja. A mentés a kiválasztott helyre kerül. A helyi adatok a Súgó és beállítások menüben törölhetők.",16));
  button(l,"← Помощь · Súgó",()->help());
 }
 static final class OfflineTopic {
  final String title;final String[][] lines,quiz;
  OfflineTopic(String title,String[][] lines,String[][] quiz){this.title=title;this.lines=lines;this.quiz=quiz;}
 }
 static final OfflineTopic[] OFFLINE={
  new OfflineTopic("Знакомство · Bemutatkozás",new String[][]{{"Jó napot kívánok!","Добрый день!"},{"A nevem Anna.","Меня зовут Анна."},{"Hogy hívják?","Как вас зовут?"},{"Örülök, hogy megismerhetem.","Приятно познакомиться."},{"Elnézést, nem értem.","Извините, я не понимаю."},{"Megismételné, kérem?","Не могли бы вы повторить?"},{"Köszönöm szépen!","Большое спасибо!"},{"Viszontlátásra!","До свидания!"}},new String[][]{{"Melyik mondattal mutatkozol be?","Как представиться?","A nevem Anna.","Меня зовут Анна.","Viszontlátásra!","До свидания!","Elnézést, nem értem.","Извините, я не понимаю.","Az „A nevem…” után mondd a neved.","После «A nevem…» назовите своё имя."},{"Melyik mondattal kérsz ismétlést?","Как попросить повторить?","Megismételné, kérem?","Не могли бы вы повторить?","Köszönöm szépen!","Большое спасибо!","Hogy hívják?","Как вас зовут?","A „Megismételné?” udvarias kérés.","«Megismételné?» — вежливая просьба повторить."}}),
  new OfflineTopic("В пекарне · A pékségben",new String[][]{{"Jó reggelt kívánok!","Доброе утро!"},{"Mit adhatok?","Что вам дать?"},{"Egy kiflit kérek.","Один рогалик, пожалуйста."},{"Mást is kér?","Что-нибудь ещё?"},{"Igen, egy zsemlét is kérek.","Да, ещё одну булочку, пожалуйста."},{"Mennyibe kerül?","Сколько это стоит?"},{"Ötszáz forint.","Пятьсот форинтов."},{"Kártyával fizetek.","Я плачу картой."}},new String[][]{{"Mit kér először a vevő?","Что покупатель просит сначала?","Egy kiflit.","Рогалик.","Egy zsemlét.","Булочку.","Egy kávét.","Кофе.","Először kiflit kér, utána zsemlét.","Сначала покупатель просит рогалик, потом булочку."},{"Hogyan fizet a vevő?","Как покупатель платит?","Kártyával.","Картой.","Készpénzzel.","Наличными.","Nem fizet.","Не платит.","A vevő bankkártyával fizet.","Покупатель платит банковской картой."}}),
  new OfflineTopic("Как пройти? · Útbaigazítás",new String[][]{{"Elnézést, hol van a buszmegálló?","Извините, где автобусная остановка?"},{"Menjen egyenesen!","Идите прямо!"},{"A sarkon forduljon balra!","На углу поверните налево!"},{"Lát egy gyógyszertárat.","Вы увидите аптеку."},{"A megálló a gyógyszertár mellett van.","Остановка находится рядом с аптекой."},{"Messze van?","Это далеко?"},{"Nincs messze, öt perc gyalog.","Недалеко, пять минут пешком."},{"Köszönöm a segítséget!","Спасибо за помощь!"}},new String[][]{{"Merre kell fordulni a sarkon?","Куда нужно повернуть на углу?","Balra.","Налево.","Jobbra.","Направо.","Sehova.","Никуда.","A sarkon balra kell fordulni.","На углу нужно повернуть налево."},{"Mi mellett van a megálló?","Рядом с чем находится остановка?","A gyógyszertár mellett.","Рядом с аптекой.","Az iskola mellett.","Рядом со школой.","A piac mellett.","Рядом с рынком.","A megálló a gyógyszertár mellett van.","Остановка находится рядом с аптекой."}}),
  new OfflineTopic("На вокзале · A vasútállomáson",new String[][]{{"Jó napot kívánok! Egy jegyet szeretnék Szegedre.","Добрый день! Я хотел бы купить билет в Сегед.","Jó napot kívánok!","Добрый день!","Egy jegyet szeretnék Szegedre.","Я хотел бы купить билет в Сегед."},{"Oda-vissza kéri?","Туда и обратно?"},{"Nem, csak oda.","Нет, только в одну сторону."},{"Mikor indul a következő vonat?","Когда отправляется следующий поезд?"},{"Tíz óra húsz perckor.","В десять часов двадцать минут."},{"Hányadik vágányról indul?","С какого пути отправляется поезд?"},{"A kettes vágányról.","Со второго пути."},{"Köszönöm szépen!","Большое спасибо!"}},new String[][]{{"Milyen jegyet kér az utas?","Какой билет просит пассажир?","Egy útra szóló jegyet.","Билет в одну сторону.","Oda-vissza jegyet.","Билет туда и обратно.","Két jegyet.","Два билета.","A „csak oda” egyirányú utazást jelent.","«Csak oda» означает поездку только в одну сторону."},{"Mikor indul a vonat?","Когда отправляется поезд?","10:20-kor.","В 10:20.","10:02-kor.","В 10:02.","12:10-kor.","В 12:10.","A vonat tíz óra húsz perckor indul.","Поезд отправляется в десять часов двадцать минут."},{"Honnan indul?","Откуда отправляется поезд?","A kettes vágányról.","Со второго пути.","Az egyes vágányról.","С первого пути.","A hármas vágányról.","С третьего пути.","A vonat a kettes vágányról indul.","Поезд отправляется со второго пути."}}),
  new OfflineTopic("Запись на приём · Időpontfoglalás",new String[][]{{"Szeretnék időpontot kérni.","Я хотел бы записаться на приём."},{"Melyik nap lenne jó önnek?","Какой день вам удобен?"},{"A kedd jó lenne.","Вторник подошёл бы."},{"Délelőtt vagy délután?","В первой или во второй половине дня?"},{"Délután, ha lehet.","Во второй половине дня, если можно."},{"Három órára tudok időpontot adni.","Могу записать вас на три часа."},{"Az nekem megfelel.","Мне это подходит."},{"Köszönöm, viszontlátásra!","Спасибо, до свидания!"}},new String[][]{{"Melyik napot választja?","Какой день выбирает посетитель?","Keddet.","Вторник.","Hétfőt.","Понедельник.","Pénteket.","Пятницу.","A látogató a keddet választja.","Посетитель выбирает вторник."},{"Mikor lesz az időpont?","На какое время записался посетитель?","Délután háromkor.","В три часа дня.","Reggel háromkor.","В три часа утра.","Délben.","В полдень.","Délután három óra: 15:00.","Три часа дня — это 15:00."},{"Hogyan jelzi a látogató, hogy jó neki az időpont?","Как посетитель говорит, что время ему подходит?","Az nekem megfelel.","Мне это подходит.","Az nekem nem felel meg.","Мне это не подходит.","Nem értem.","Я не понимаю.","A „megfelel” itt azt jelenti, hogy jó neki az időpont.","«Megfelel» здесь означает, что время подходит."}}),
  new OfflineTopic("На работе · A munkahelyen",new String[][]{{"Mikor kezdődik a munka?","Когда начинается работа?"},{"Reggel nyolckor.","В восемь утра."},{"Hol találom a főnököt?","Где я могу найти начальника?"},{"Az irodában van.","Он в офисе."},{"Segítene nekem, kérem?","Не могли бы вы мне помочь?"},{"Persze, mutassa meg a feladatot!","Конечно, покажите задание!"},{"Ezt már befejeztem.","Это я уже закончил."},{"Rendben, tartson egy kis szünetet!","Хорошо, сделайте небольшой перерыв!"}},new String[][]{{"Mikor kezdődik a munka?","Когда начинается работа?","Reggel nyolckor.","В восемь утра.","Délben.","В полдень.","Este nyolckor.","В восемь вечера.","A munka reggel nyolckor kezdődik.","Работа начинается в восемь утра."},{"Hol van a főnök?","Где начальник?","Az irodában.","В офисе.","A boltban.","В магазине.","A buszon.","В автобусе.","A főnök az irodában van.","Начальник в офисе."},{"Mit kér a dolgozó?","О чём просит работник?","Segítséget.","О помощи.","Szabadságot.","Об отпуске.","Pénzt.","О деньгах.","A „Segítene nekem?” mondattal segítséget kér.","Фразой «Segítene nekem?» работник просит о помощи."}}),
  new OfflineTopic("На почте · A postán",new String[][]{{"Egy csomagért jöttem.","Я пришёл за посылкой."},{"Megmutatná az értesítőt?","Не могли бы вы показать извещение?"},{"Igen, itt van a telefonomon.","Да, вот оно на моём телефоне."},{"Kérem a személyi igazolványát is!","Покажите, пожалуйста, также удостоверение личности!"},{"Tessék.","Вот, пожалуйста."},{"Itt írja alá, kérem!","Распишитесь здесь, пожалуйста!"},{"Kell még valamit fizetnem?","Мне нужно ещё что-нибудь платить?"},{"Nem, a csomagot már kifizették.","Нет, посылка уже оплачена."}},new String[][]{{"Miért jött az ügyfél?","Зачем пришёл клиент?","Egy csomagért.","За посылкой.","Egy bélyegért.","За маркой.","Egy újságért.","За газетой.","Az ügyfél csomagért jött.","Клиент пришёл за посылкой."},{"Mit kell megmutatnia?","Что нужно показать?","Az értesítőt és az igazolványt.","Извещение и удостоверение личности.","A vonatjegyet.","Билет на поезд.","A bankkártyát.","Банковскую карту.","Két dolgot kérnek: az értesítőt és az igazolványt.","Просят показать две вещи: извещение и удостоверение личности."},{"Kell fizetnie?","Нужно ли платить?","Nem.","Нет.","Igen, ötszáz forintot.","Да, пятьсот форинтов.","Igen, ezer forintot.","Да, тысячу форинтов.","A csomagot már kifizették.","Посылка уже оплачена."}}),
  new OfflineTopic("В библиотеке · A könyvtárban",new String[][]{{"Szeretnék beiratkozni a könyvtárba.","Я хотел бы записаться в библиотеку."},{"Milyen könyveket keres?","Какие книги вы ищете?"},{"Egyszerű magyar nyelvű könyveket.","Простые книги на венгерском языке."},{"Ezeket a könyveket ajánlom.","Рекомендую эти книги."},{"Meddig lehet nálam a könyv?","Как долго книга может оставаться у меня?"},{"Három hétig.","Три недели."},{"Meg lehet hosszabbítani a határidőt?","Можно продлить срок?"},{"Igen, ha más nem vár a könyvre.","Да, если никто другой не ждёт эту книгу."}},new String[][]{{"Milyen könyveket keres a tanuló?","Какие книги ищет учащийся?","Egyszerű magyar nyelvű könyveket.","Простые книги на венгерском языке.","Orosz szakácskönyveket.","Кулинарные книги на русском языке.","Angol újságokat.","Английские газеты.","A tanuló egyszerű magyar nyelvű könyveket keres.","Учащийся ищет простые книги на венгерском языке."},{"Meddig lehet nála a könyv?","На какой срок можно взять книгу?","Három hétig.","На три недели.","Három napig.","На три дня.","Egy hónapig.","На месяц.","A könyvet három hétre lehet hazavinni.","Книгу можно взять домой на три недели."},{"Mikor hosszabbítható meg a határidő?","Когда можно продлить срок?","Ha más nem vár a könyvre.","Если книгу никто больше не ждёт.","Soha.","Никогда.","Csak hétfőn.","Только в понедельник.","A határidő akkor hosszabbítható meg, ha más nem vár a könyvre.","Срок можно продлить, если книгу больше никто не ждёт."}})
 };
 void offlineMenu(String retry){
  retryFromOffline=safe(Uri.parse(retry))?retry:"";failedUrl="";stopStudy();loading.setVisibility(View.GONE);
  home=true;panel="offline";if(web!=null){web.stopLoading();web.onPause();}
  LinearLayout l=screen();l.addView(label("Без интернета · Offline leckék",25));
  l.addView(label("8 коротких тем A1–A2, русский перевод по нажатию и вопросы для самопроверки. Для звука может понадобиться заранее установленный венгерский голос.",16));
  button(l,"Аудирование · Hallásértés",()->listeningMenu());
  button(l,"Читать без отвлечений · Olvasómód",()->readerMenu());
  for(OfflineTopic topic:OFFLINE){
   int best=prefs.getInt("offline-best-"+topic.title,-1);int resume=Math.max(0,Math.min(topic.lines.length-1,prefs.getInt("offline-position-"+topic.title,0)));
   button(l,topic.title+(best<0?"":" · "+best+"/"+topic.quiz.length),()->openOfflineTopic(topic,resume));
  }
  if(!retryFromOffline.isEmpty()){String url=retryFromOffline;button(l,"↻ Повторить открытие урока · Újrapróbálás",()->open(url));}
  button(l,"← Главная",()->home());
 }
 void readerMenu(){
  stopStudy();stopAudio();home=true;panel="reader-menu";LinearLayout l=screen();
  l.addView(label("Читать без отвлечений · Olvasómód",25));
  l.addView(label("Весь текст одной темы на одной странице. Русский перевод можно открыть отдельно под каждой фразой.",16));
  for(OfflineTopic topic:OFFLINE)button(l,topic.title,()->reader(topic));
  button(l,"← К темам · Témák",()->offlineMenu(retryFromOffline));
 }
 void reader(OfflineTopic topic){reader(topic,false);}
 void reader(OfflineTopic topic,boolean fromListening){
  home=true;panel=fromListening?"listening-reader":"reader";startStudy();LinearLayout l=screen();
  l.addView(label(topic.title,25));l.addView(label("Читайте в своём темпе.",16));
  for(String[] pair:topic.lines){
   offlineTranslation(l,pair,true);
   button(l,"▶ Слушать · Meghallgatás",()->speakHungarian(pair[0],1f));
   View separator=new View(this);separator.setBackgroundColor(darkMode()?0xFF36574E:0xFFD8E5DF);LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(-1,dp(1));lp.topMargin=dp(8);lp.bottomMargin=dp(12);l.addView(separator,lp);
  }
  if(fromListening)button(l,"← К аудированию · Vissza a hallásértéshez",()->listeningMenu());
  else{button(l,"Вопросы · Gyakorlás",()->offlineQuestion(topic,0,0));button(l,"← Olvasómód",()->readerMenu());}
 }
 void openOfflineTopic(OfflineTopic topic,int resume){
  if(resume<=0){offlineLine(topic,0);return;}
  stopStudy();home=true;panel="offline-resume";LinearLayout l=screen();
  l.addView(label(topic.title,25));l.addView(label("Вы остановились на предложении "+(resume+1)+" из "+topic.lines.length+".",18));
  button(l,"Продолжить",()->offlineLine(topic,resume));
  button(l,"Сначала · Elölről",()->offlineLine(topic,0));
  button(l,"← К темам · Témák",()->offlineMenu(retryFromOffline));
 }
 int dueCount(){
  JSONArray a=words();int count=0;long now=System.currentTimeMillis();
  for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&o.optLong("due",0)<=now)count++;}
  return count;
 }
 void dailyPlan(){
  stopStudy();stopAudio();home=true;panel="daily-plan";LinearLayout l=screen();l.addView(label("Что учить сегодня? · Mai ajánlás",25));
  long seconds=studySeconds(today());int remaining=Math.max(0,goal()-(int)(seconds/60));
  l.addView(label(remaining==0?"Дневная цель достигнута! Можно продолжать по желанию.":"До дневной цели: "+remaining+" мин.",18));
  int due=dueCount();l.addView(label("1. Повторение · Ismétlés",20));
  if(due>0){l.addView(label("Карточек к повторению: "+due+". Начните с самых давно ожидающих.",16));button(l,"Повторить ("+Math.min(due,20)+") · Ismétlés",()->startReview(false));}
  else if(words().length()==0){l.addView(label("Сохраните полезные фразы из офлайн-уроков или добавьте свои слова.",16));button(l,"Мой словарь · Saját szótár",()->vocabMenu());}
  else l.addView(label("На данный момент все карточки повторены.",16));
  l.addView(label("2. Практика · Gyakorlás",20));
  int errors=mistakeCount();if(errors>0){l.addView(label("Вопросов для повторения: "+errors,16));button(l,"Работа над ошибками · Hibajavítás",()->mistakeMenu());}
  OfflineTopic candidate=null;int resume=0;
  for(OfflineTopic t:OFFLINE){int pos=prefs.getInt("offline-position-"+t.title,0);if(pos>0&&pos<t.lines.length){candidate=t;resume=pos;break;}}
  if(candidate==null)for(OfflineTopic t:OFFLINE){int best=prefs.getInt("offline-best-"+t.title,-1);if(best>=0&&best<t.quiz.length){candidate=t;break;}}
  if(candidate==null)for(OfflineTopic t:OFFLINE){if(prefs.getInt("offline-best-"+t.title,-1)<0){candidate=t;break;}}
  if(candidate!=null){final OfflineTopic topic=candidate;final int pos=resume;l.addView(label(pos>0?"Продолжите незаконченный урок.":"Прочитайте тему и ответьте на вопросы.",16));button(l,topic.title,()->openOfflineTopic(topic,pos));}
  else{l.addView(label("Во всех восьми темах уже есть максимальный результат. Попробуйте новый онлайн-урок.",16));button(l,"Все уроки · A1–B2",()->languageMenu());}
  l.addView(label("3. Аудирование · Hallásértés",20));button(l,"Слушать и понимать · Hallásértés",()->listeningMenu());
  l.addView(label("Разговорная практика · Beszédgyakorlás",20));button(l,"Говорить по-венгерски · Beszéd",()->speakingMenu());
  l.addView(label("4. Письмо · Írás",20));button(l,"Составить предложение · Mondatalkotás",()->sentenceMenu());
  if(words().length()>0)button(l,"Написать по-венгерски · Írásgyakorlás",()->startWriting());
  else l.addView(label("Добавьте слова в свой словарь, чтобы открыть персональное упражнение.",16));
  l.addView(label("Рекомендации основаны на ваших локальных результатах и сроках повторения, а не на официальной оценке уровня.",14));
  button(l,"← Главная",()->home());
 }
 void offlineLine(OfflineTopic topic,int position){
  prefs.edit().putInt("offline-position-"+topic.title,position).apply();panel="offline-line";startStudy();LinearLayout l=screen();l.addView(label(topic.title,25));
  l.addView(label((position+1)+" / "+topic.lines.length,16));
  String[] pair=topic.lines[position];offlineTranslation(l,pair,false);pronunciation(l,pair[0]);
  button(l,"☆ В мой словарь · Saját szótárba",()->saveOfflinePair(pair));
  if(position+1<topic.lines.length)button(l,"Дальше · Következő →",()->offlineLine(topic,position+1));
  else button(l,"Вопросы ("+topic.quiz.length+") · Gyakorlás →",()->offlineQuestion(topic,0,0));
  int topicIndex=Arrays.asList(OFFLINE).indexOf(topic);
  if(topicIndex>=0&&topicIndex<SPEAKING.length){
   button(l,"Говорить на эту тему · Beszédgyakorlás ehhez a témához",()->{
    stopAudio();
    speakingReturn=()->offlineLine(topic,position);
    speakingCard(topicIndex,0,0,false);
   });
  }
  if(position>0)button(l,"← Назад · Előző mondat",()->offlineLine(topic,position-1));
  button(l,"← К темам · Témák",()->offlineMenu(retryFromOffline));
 }
 // The first pair remains the original stable line for audio, saving and assessment.
 // Optional following pairs are explicitly aligned sentence translations for reading only.
 void offlineTranslation(LinearLayout layout,String[] line,boolean comfortableSpacing){
  for(int i=line.length>2?2:0;i<line.length;i+=2){
   String sentence=line[i],translation=line[i+1];
   TextView hu=label(sentence,23);hu.setTextLocale(new Locale("hu","HU"));
   if(comfortableSpacing)hu.setLineSpacing(dp(3),1.15f);
   layout.addView(hu);
   translationToggle(layout,sentence,translation,19);
  }
 }
 void saveOfflinePair(String[] pair){
  JSONArray a=words();for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&pair[0].equalsIgnoreCase(o.optString("hu"))&&pair[1].equalsIgnoreCase(o.optString("ru"))){Toast.makeText(this,"Уже в словаре.",Toast.LENGTH_SHORT).show();return;}}
  if(a.length()>=4000){Toast.makeText(this,"Словарь заполнен.",Toast.LENGTH_LONG).show();return;}
  try{a.put(new JSONObject().put("id",UUID.randomUUID().toString()).put("hu",pair[0]).put("ru",pair[1]).put("example","").put("due",0L).put("stage",0));saveWords(a);Toast.makeText(this,"Сохранено в словаре.",Toast.LENGTH_SHORT).show();}catch(JSONException e){Toast.makeText(this,"Не удалось сохранить.",Toast.LENGTH_SHORT).show();}
 }
 void offlineQuestion(OfflineTopic topic,int position,int score){
  panel=position==topic.quiz.length?"offline-result":"offline-quiz";if(isOfflineStudy())startStudy();else stopStudy();LinearLayout l=screen();l.addView(label(topic.title,24));
  if(position==topic.quiz.length){
   String key="offline-best-"+topic.title;int best=Math.max(score,prefs.getInt(key,0));prefs.edit().putInt(key,best).remove("offline-position-"+topic.title).apply();
   l.addView(label("Лучший результат · Legjobb eredmény: "+best+" / "+topic.quiz.length,17));
   l.addView(label("Результат / Eredmény: "+score+" / "+topic.quiz.length,24));
   if(mistakeCount()>0)button(l,"Работа над ошибками · Hibajavítás",()->mistakeMenu());
   button(l,"Прочитать снова · Újraolvasás",()->offlineLine(topic,0));
   button(l,"Повторить вопросы · Újrakezdés",()->offlineQuestion(topic,0,0));
  }else{
   l.addView(label((position+1)+" / "+topic.quiz.length,16));
   readingCheck(l,topic,position,position+1==topic.quiz.length?"Результат · Eredmény":"Дальше · Következő →",
    correct->offlineQuestion(topic,position+1,score+(correct?1:0)));
  }
  button(l,"← К темам · Témák",()->offlineMenu(retryFromOffline));
 }
 interface ReadingNext {void run(boolean correct);}
 void readingCheck(LinearLayout layout,OfflineTopic topic,int question,String nextText,ReadingNext next){
  // Row: HU/RU question, three HU/RU choices (correct first), HU/RU explanation.
  String[] row=topic.quiz[question];
  LinearLayout card=new LinearLayout(this);card.setOrientation(LinearLayout.VERTICAL);layout.addView(card);
  translatedStudyLines(card,row[0],row[1]);
  ArrayList<Integer> order=new ArrayList<>(Arrays.asList(2,4,6));Collections.shuffle(order);
  LinearLayout[] slots=new LinearLayout[3];
  ArrayList<Button> options=new ArrayList<>();
  boolean[] answered={false};
  for(int i=0;i<order.size();i++){
   int index=order.get(i);
   LinearLayout slot=new LinearLayout(this);slot.setOrientation(LinearLayout.VERTICAL);slots[i]=slot;card.addView(slot);
   Button choice=button(slot,row[index],()->{
    if(answered[0])return;
    answered[0]=true;
    boolean correct=index==2;
    rememberMistake(topic,question,correct);
    for(Button option:options)option.setEnabled(false);
    TextView feedback=label(correct?"✓ Верно!":"Правильный ответ: "+row[2],17);
    card.addView(feedback);feedback.announceForAccessibility(feedback.getText());
    for(int j=0;j<order.size();j++){
     int entry=order.get(j);
     translationToggle(slots[j],row[entry],row[entry+1]);
    }
    translatedStudyLines(card,row[8],row[9]);
    button(card,nextText,()->next.run(correct));
   });
   choice.setTextLocale(new Locale("hu","HU"));options.add(choice);
  }
 }
 int mistakeMask(OfflineTopic topic){return prefs.getInt("offline-mistakes-"+topic.title,0)&((1<<topic.quiz.length)-1);}
 void rememberMistake(OfflineTopic topic,int question,boolean correct){
  int bit=1<<question,old=mistakeMask(topic);
  prefs.edit().putInt("offline-mistakes-"+topic.title,correct?old&~bit:old|bit).apply();
 }
 int mistakeCount(){int total=0;for(OfflineTopic t:OFFLINE)total+=Integer.bitCount(mistakeMask(t));return total;}
 static final class MissedQuestion {
  final OfflineTopic topic;final int index;
  MissedQuestion(OfflineTopic topic,int index){this.topic=topic;this.index=index;}
 }
 void mistakeMenu(){
  stopStudy();stopAudio();home=true;panel="mistakes";LinearLayout l=screen();
  l.addView(label("Работа над ошибками · Hibajavítás",25));
  int total=mistakeCount();l.addView(label("Вопросов для повторения: "+total,18));
  l.addView(label(total==0?"Пока нет ошибок. Продолжайте изучать темы.":"Повторите вопросы, на которые вы ответили неверно. После правильного ответа вопрос исчезнет из этого списка.",16));
  ArrayList<MissedQuestion> all=new ArrayList<>();
  for(OfflineTopic t:OFFLINE){int mask=mistakeMask(t);for(int i=0;i<t.quiz.length;i++)if((mask&(1<<i))!=0)all.add(new MissedQuestion(t,i));}
  if(!all.isEmpty()){Collections.shuffle(all);button(l,"Начать · Gyakorlás",()->mistakeCard(all,0,0));}
  for(OfflineTopic t:OFFLINE){int mask=mistakeMask(t);if(mask==0)continue;ArrayList<MissedQuestion> group=new ArrayList<>();for(int i=0;i<t.quiz.length;i++)if((mask&(1<<i))!=0)group.add(new MissedQuestion(t,i));button(l,t.title+" ("+group.size()+")",()->mistakeCard(group,0,0));}
  button(l,"← Главная",()->home());
 }
 void mistakeCard(ArrayList<MissedQuestion> cards,int position,int score){
  boolean done=position>=cards.size();panel=done?"mistake-result":"mistake-practice";if(done)stopStudy();else startStudy();
  LinearLayout l=screen();l.addView(label("Работа над ошибками · Hibajavítás",24));
  if(done){l.addView(label("Верно: "+score+" / "+cards.size(),23));l.addView(label("Осталось вопросов: "+mistakeCount(),17));button(l,"← К ошибкам · Hibák",()->mistakeMenu());return;}
  MissedQuestion card=cards.get(position);
  l.addView(label((position+1)+" / "+cards.size()+" · "+card.topic.title,16));
  readingCheck(l,card.topic,card.index,"Дальше · Tovább",correct->mistakeCard(cards,position+1,score+(correct?1:0)));
  button(l,"Закончить · Befejezés",()->mistakeMenu());
 }
 void listeningMenu(){
  stopStudy();stopAudio();home=true;panel="listening-menu";LinearLayout l=screen();
  l.addView(label("Аудирование · Hallásértés",25));
  l.addView(label("Выберите тему. Варианты ответа откроются после полного прослушивания. Нужен венгерский голос Android. Если звука нет, эту же тему можно прочитать без оценки.",16));
  for(OfflineTopic topic:OFFLINE){
   int best=prefs.getInt("listening-best-"+topic.title,-1);
   button(l,topic.title+(best<0?"":" · "+best+"/3"),()->startListening(topic));
  }
  button(l,"← Главная",()->home());
 }
 void startListening(OfflineTopic topic){
  ArrayList<Integer> indices=new ArrayList<>();for(int i=0;i<topic.lines.length;i++)indices.add(i);
  Collections.shuffle(indices);listeningCard(topic,new ArrayList<>(indices.subList(0,3)),0,0);
 }
 void listeningCard(OfflineTopic topic,ArrayList<Integer> questions,int pos,int score){
  boolean done=pos>=questions.size();panel=done?"listening-result":"listening";if(done)stopStudy();else startStudy();
  LinearLayout l=screen();l.addView(label("Аудирование · Hallásértés",24));l.addView(label(topic.title,18));
  if(done){
   String key="listening-best-"+topic.title;int best=Math.max(score,prefs.getInt(key,0));prefs.edit().putInt(key,best).apply();
   l.addView(label("Результат / Eredmény: "+score+" / "+questions.size(),24));
   l.addView(label("Лучший результат · Legjobb eredmény: "+best+" / "+questions.size(),17));
   button(l,"Ещё раз · Újra",()->startListening(topic));button(l,"← Аудирование · Hallásértés",()->listeningMenu());return;
  }
  int correctIndex=questions.get(pos);String[] pair=topic.lines[correctIndex];
  l.addView(label((pos+1)+" / "+questions.size(),16));l.addView(label("Прослушайте фразу и выберите перевод.",19));
  final boolean[] heard={false};final boolean[] answered={false};
  ArrayList<Button> options=new ArrayList<>();
  TextView audioStatus=label(LISTEN_START,16);l.addView(audioStatus);
  audioStatus.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
  Runnable unlocked=()->{
   if(answered[0])return;
   heard[0]=true;
   for(Button option:options){option.setEnabled(true);option.setAlpha(1f);}
   audioStatus.setText("Теперь выберите перевод. · Most válassz fordítást.");
  };
  Runnable unavailable=()->audioStatus.setText("Звук недоступен. Повторите или прочитайте тему. · Nincs hang. Próbáld újra, vagy olvasd el a témát.");
  Runnable resetStatus=()->{if(!answered[0])audioStatus.setText(heard[0]?"Теперь выберите перевод. · Most válassz fordítást.":LISTEN_START);};
  button(l,"▶ Слушать · Meghallgatás",()->{
   if(answered[0])return;
   audioStatus.setText("Воспроизведение… · Lejátszás…");
   requestListening(pair[0],1f,unlocked,unavailable,resetStatus);
  });
  button(l,"▶ Медленнее · Lassabban",()->{
   if(answered[0])return;
   audioStatus.setText("Воспроизведение… · Lejátszás…");
   requestListening(pair[0],0.8f,unlocked,unavailable,resetStatus);
  });
  button(l,"■ Остановить · Leállítás",()->{stopAudio();resetStatus.run();});
  ArrayList<Integer> choices=new ArrayList<>();for(int i=0;i<topic.lines.length;i++)if(i!=correctIndex&&!topic.lines[i][1].equals(pair[1]))choices.add(i);
  Collections.shuffle(choices);ArrayList<Integer> order=new ArrayList<>(choices.subList(0,2));order.add(correctIndex);Collections.shuffle(order);
  for(int index:order){
   Button option=button(l,topic.lines[index][1],()->{
    if(!heard[0]||answered[0])return;answered[0]=true;stopAudio();audioStatus.setVisibility(View.GONE);boolean correct=index==correctIndex;
    for(Button b:options)b.setEnabled(false);
    TextView feedback=label((correct?"✓ Верно!":"Правильный ответ:")+"\n"+pair[0]+"\n"+pair[1],19);l.addView(feedback);feedback.announceForAccessibility(feedback.getText());
    button(l,"Дальше · Tovább",()->listeningCard(topic,questions,pos+1,score+(correct?1:0)));
   });option.setEnabled(false);option.setAlpha(0.65f);options.add(option);
  }
  button(l,"Читать без оценки · Olvasás pontozás nélkül",()->reader(topic,true));
  button(l,"Закончить · Befejezés",()->listeningMenu());
 }
 void requestListening(String phrase,float rate,Runnable completed,Runnable unavailable,Runnable stopped){
  cancelListeningAudio();
  if(!speechReady||tts==null||tts.setLanguage(new Locale("hu","HU"))<TextToSpeech.LANG_AVAILABLE){
   unavailable.run();return;
  }
  tts.stop();
  tts.setSpeechRate(rate);
  String id="listening-"+UUID.randomUUID();
  listeningUtterance=id;
  listeningDone=completed;listeningFailed=unavailable;listeningStopped=stopped;
  if(tts.speak(phrase,TextToSpeech.QUEUE_FLUSH,null,id)!=TextToSpeech.SUCCESS){
   finishListeningAudio(id,false);return;
  }
  listeningTimeout=()->{finishListeningAudio(id,false);tts.stop();};
  timer.postDelayed(listeningTimeout,25000);
 }

 void sentenceMenu(){
  stopStudy();stopAudio();home=true;panel="sentence-menu";LinearLayout l=screen();
  l.addView(label("Составление предложений · Mondatalkotás",25));
  l.addView(label("Соберите фразу из урока или напишите её сами. Счётчик показывает совпадения с образцом, а не знание грамматики.",16));
  for(OfflineTopic topic:OFFLINE){int best=prefs.getInt("sentence-best-"+topic.title,-1);button(l,topic.title+(best<0?"":" · "+best+"/3"),()->startSentence(topic));}
  button(l,"← Главная",()->home());
 }
 void startSentence(OfflineTopic topic){
  ArrayList<Integer> indices=new ArrayList<>();for(int i=0;i<topic.lines.length;i++)if(topic.lines[i][0].trim().split("\\s+").length>=3)indices.add(i);
  if(indices.size()<3){Toast.makeText(this,"Недостаточно предложений.",Toast.LENGTH_SHORT).show();return;}
  Collections.shuffle(indices);sentenceCard(topic,new ArrayList<>(indices.subList(0,3)),0,0);
 }
 String sentenceForm(String value){return normalized(value).replaceAll("[.!?]+$","").trim();}
 void sentenceCard(OfflineTopic topic,ArrayList<Integer> questions,int pos,int score){
  boolean done=pos>=questions.size();panel=done?"sentence-result":"sentence-practice";if(done)stopStudy();else startStudy();
  LinearLayout l=screen();l.addView(label("Составление предложений · Mondatalkotás",24));l.addView(label(topic.title,17));
  if(done){String key="sentence-best-"+topic.title;int best=Math.max(score,prefs.getInt(key,0));prefs.edit().putInt(key,best).apply();
   l.addView(label("Совпадения с образцом · Egyezés a mintával: "+score+" / "+questions.size(),24));
   l.addView(label("Лучшее число совпадений · Legjobb egyezésszám: "+best+" / "+questions.size(),17));
   l.addView(label("Другие правильные формулировки тоже возможны. Это не оценка грамматики.",16));
   button(l,"Ещё раз · Újra",()->startSentence(topic));button(l,"← К темам · Témák",()->sentenceMenu());return;
  }
  String[] pair=topic.lines[questions.get(pos)];l.addView(label((pos+1)+" / "+questions.size(),16));TextView cue=label(pair[1],22);cue.setTextLocale(new Locale("ru"));l.addView(cue);TextView instructions=label("Нажимайте на слова в нужном порядке или напишите ответ сами.",16);l.addView(instructions);
  EditText input=wordInput(l,"Magyarul…","");input.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
  ArrayList<String> tokens=new ArrayList<>();Collections.addAll(tokens,pair[0].trim().split("\\s+"));Collections.shuffle(tokens);
  LinearLayout bank=new LinearLayout(this);bank.setOrientation(LinearLayout.VERTICAL);l.addView(bank);
  ArrayList<Button> keys=new ArrayList<>();
  LinearLayout line=null;
  for(int i=0;i<tokens.size();i++){
   if(i%2==0){line=new LinearLayout(this);line.setOrientation(LinearLayout.HORIZONTAL);bank.addView(line);}
   String token=tokens.get(i);Button key=new Button(this);key.setAllCaps(false);key.setText(token);key.setMinHeight(dp(48));line.addView(key,new LinearLayout.LayoutParams(0,-2,1));keys.add(key);
   key.setOnClickListener(v->{String old=input.getText().toString().trim();input.setText(old.isEmpty()?token:old+" "+token);input.setSelection(input.length());key.setEnabled(false);});
  }
  TextView feedback=label("",18);l.addView(feedback);
  LinearLayout actions=new LinearLayout(this);actions.setOrientation(LinearLayout.VERTICAL);l.addView(actions);
  button(actions,"Очистить · Törlés",()->{input.setText("");for(Button k:keys)k.setEnabled(true);});
  final boolean[] answered={false};
  button(actions,"Проверить · Ellenőrzés",()->{
   if(answered[0])return;String answer=input.getText().toString();if(answer.trim().isEmpty()){feedback.setText("Сначала составьте предложение.");return;}
   answered[0]=true;boolean correct=sentenceForm(answer).equals(sentenceForm(pair[0]));
   cue.setVisibility(View.GONE);instructions.setVisibility(View.GONE);bank.setVisibility(View.GONE);
   input.setEnabled(false);actions.removeAllViews();
   feedback.setText(correct?"✓ Совпадает с образцом!":"Ваша фраза отличается от образца. Она тоже может быть правильной.");
   feedback.announceForAccessibility(feedback.getText());
   actions.addView(label("Образец из урока · Minta a leckéből",16));
   translatedStudyLines(actions,pair[0],pair[1]);
   pronunciation(actions,pair[0]);button(actions,"Дальше · Tovább",()->sentenceCard(topic,questions,pos+1,score+(correct?1:0)));
  });
  button(l,"Закончить · Befejezés",()->sentenceMenu());
 }
 static final String[][][] SPEAKING={
  {{"Представьтесь собеседнику.","Jó napot kívánok! A nevem Anna.","Добрый день! Меня зовут Анна."},{"Попросите собеседника повторить сказанное.","Megismételné, kérem?","Не могли бы вы повторить?"},{"Вежливо попрощайтесь.","Köszönöm szépen! Viszontlátásra!","Большое спасибо! До свидания!"}},
  {{"Попросите одну булочку и один рогалик.","Egy zsemlét és egy kiflit kérek.","Одну булочку и один рогалик, пожалуйста."},{"Узнайте цену.","Mennyibe kerül?","Сколько это стоит?"},{"Скажите, что платите картой.","Kártyával fizetek.","Я плачу картой."}},
  {{"Спросите, где автобусная остановка.","Elnézést, hol van a buszmegálló?","Извините, где автобусная остановка?"},{"Скажите, что надо повернуть налево на углу.","A sarkon forduljon balra!","На углу поверните налево!"},{"Поблагодарите за помощь.","Köszönöm a segítséget!","Спасибо за помощь!"}},
  {{"Купите билет до Сегеда в одну сторону.","Egy jegyet szeretnék Szegedre, csak oda.","Я хотел бы купить билет в Сегед в одну сторону."},{"Спросите, когда отправляется следующий поезд.","Mikor indul a következő vonat?","Когда отправляется следующий поезд?"},{"Узнайте номер пути.","Hányadik vágányról indul?","С какого пути отправляется поезд?"}},
  {{"Попросите записать вас на приём.","Szeretnék időpontot kérni.","Я хотел бы записаться на приём."},{"Предложите вторник после обеда.","Kedd délután jó lenne.","Вторник после обеда подошёл бы."},{"Скажите, что предложенное время вам подходит.","Az nekem megfelel.","Мне это подходит."}},
  {{"Узнайте, когда начинается работа.","Mikor kezdődik a munka?","Когда начинается работа?"},{"Вежливо попросите помочь.","Segítene nekem, kérem?","Не могли бы вы мне помочь?"},{"Скажите, что уже закончили задание.","Ezt a feladatot már befejeztem.","Это задание я уже закончил."}},
  {{"Скажите, что пришли за посылкой.","Egy csomagért jöttem.","Я пришёл за посылкой."},{"Скажите, что извещение у вас в телефоне.","Az értesítő itt van a telefonomon.","Извещение здесь, на моём телефоне."},{"Спросите, нужно ли ещё что-то платить.","Kell még valamit fizetnem?","Мне нужно ещё что-нибудь платить?"}},
  {{"Попросите записать вас в библиотеку.","Szeretnék beiratkozni a könyvtárba.","Я хотел бы записаться в библиотеку."},{"Скажите, что ищете простые книги на венгерском.","Egyszerű magyar nyelvű könyveket keresek.","Я ищу простые книги на венгерском языке."},{"Спросите, можно ли продлить срок.","Meg lehet hosszabbítani a határidőt?","Можно продлить срок?"}}
 };
 Runnable speakingReturn;
 void speakingMenu(){
  speakingReturn=null;
  stopStudy();stopAudio();home=true;panel="speaking-menu";LinearLayout l=screen();
  l.addView(label("Разговорная практика · Beszédgyakorlás",25));
  l.addView(label("Скажите ответ вслух. Затем откройте образец, прослушайте его и сравните со своим ответом. Микрофон не используется. Это самооценка, а не автоматическая проверка произношения.",16));
  button(l,"Диалоги по ролям · Szerepjáték",()->roleplayMenu());
  l.addView(label("Короткие задания · Rövid gyakorlatok",19));
  for(int i=0;i<SPEAKING.length;i++){final int topic=i;button(l,OFFLINE[i].title,()->speakingCard(topic,0,0,false));}
  button(l,"← Главная",()->home());
 }
 void translatedStudyLines(LinearLayout layout,String hungarian,String russian){
  // These authored A1–A2 pairs have matching sentence boundaries.
  String boundary="(?<=[.!?])\\s+";
  String[] hu=hungarian.split(boundary),ru=russian.split(boundary);
  if(hu.length!=ru.length){hu=new String[]{hungarian};ru=new String[]{russian};}
  for(int i=0;i<hu.length;i++){
   String phrase=hu[i];
   TextView original=label(phrase,23);original.setTextLocale(new Locale("hu","HU"));layout.addView(original);
   translationToggle(layout,phrase,ru[i]);
  }
 }
 void translationToggle(LinearLayout layout,String phrase,String russian){translationToggle(layout,phrase,russian,18);}
 void translationToggle(LinearLayout layout,String phrase,String russian,int size){
  TextView translation=label(russian,size);translation.setTextLocale(new Locale("ru"));translation.setVisibility(View.GONE);
  Button toggle=button(layout,"Показать перевод",()->{});
  toggle.setContentDescription("Показать перевод: "+phrase);
  toggle.setOnClickListener(v->{
   boolean show=translation.getVisibility()!=View.VISIBLE;
   translation.setVisibility(show?View.VISIBLE:View.GONE);
   String action=show?"Скрыть перевод":"Показать перевод";
   toggle.setText(action);toggle.setContentDescription(action+": "+phrase);
  });
  layout.addView(translation);
 }
 void leaveSpeaking(){
  Runnable destination=speakingReturn;
  speakingReturn=null;
  stopAudio();
  if(destination==null)speakingMenu();else destination.run();
 }
 void speakingCard(int topic,int pos,int confident,boolean reveal){
  boolean done=pos>=SPEAKING[topic].length;panel=done?"speaking-result":"speaking-practice";if(done)stopStudy();else startStudy();
  LinearLayout l=screen();l.addView(label("Разговорная практика · Beszédgyakorlás",24));l.addView(label(OFFLINE[topic].title,18));
  if(done){l.addView(label("Самооценка: "+confident+" / "+SPEAKING[topic].length,24));l.addView(label("Это ваша оценка уверенности, а не результат проверки речи.",16));button(l,"Ещё раз · Újra",()->speakingCard(topic,0,0,false));button(l,speakingReturn==null?"← К темам · Témák":"← К предложению · Vissza a mondathoz",()->leaveSpeaking());return;}
  String[] task=SPEAKING[topic][pos];l.addView(label((pos+1)+" / "+SPEAKING[topic].length,16));l.addView(label(task[0],22));
  l.addView(label("Скажите по-венгерски вслух.",17));
  if(!reveal)button(l,"Показать образец · Mintamondat",()->speakingCard(topic,pos,confident,true));
  else{translatedStudyLines(l,task[1],task[2]);pronunciation(l,task[1]);l.addView(label("Удалось передать смысл самостоятельно? Другие верные формулировки тоже подходят.",16));
   button(l,"Да, самостоятельно · Önállóan ment",()->speakingCard(topic,pos+1,confident+1,false));button(l,"Нужно повторить · Még gyakorlom",()->speakingCard(topic,pos+1,confident,false));}
  button(l,speakingReturn==null?"Закончить · Befejezés":"← К предложению · Vissza a mondathoz",()->leaveSpeaking());
 }
 static final String[] ROLE_TITLES={"Időpontfoglalás · Запись на приём","Jegyvásárlás · Покупка билета","Csomagátvétel · Получение посылки","Új munkahely · Новое рабочее место","B1 · Lakásbérlés · Аренда жилья","B1 · Ügyintézés · В учреждении","B2 · Munkahelyi egyeztetés · Рабочее обсуждение","B2 · Panaszkezelés · Урегулирование претензии"};
 static final String[][][] ROLE_TURNS={
  {{"Jó napot kívánok! Miben segíthetek?","Добрый день! Чем могу помочь?","Попросите записать вас на приём.","Szeretnék időpontot kérni.","Я хотел бы записаться на приём."},{"Melyik nap lenne jó önnek?","Какой день вам удобен?","Предложите вторник.","A kedd jó lenne.","Вторник подошёл бы."},{"Kedden délelőtt tízre tudok időpontot adni.","Во вторник могу записать вас на десять утра.","Скажите, что утром вы работаете, и попросите записать вас на вторую половину дня.","Délelőtt dolgozom. Délutánra lehetne?","Утром я работаю. Можно на вторую половину дня?"},{"Délután háromkor megfelel?","В три часа дня вам подходит?","Согласитесь и поблагодарите.","Igen, az megfelel. Köszönöm szépen!","Да, мне подходит. Большое спасибо!"}},
  {{"Jó napot! Hová szeretne utazni?","Добрый день! Куда вы хотите поехать?","Попросите билет в Сегед.","Egy jegyet szeretnék Szegedre.","Я хотел бы купить билет в Сегед."},{"Oda-vissza kéri?","Туда и обратно?","Скажите, что билет нужен только в одну сторону.","Nem, csak oda kérem.","Нет, только в одну сторону, пожалуйста."},{"A következő vonat fél tizenegykor indul.","Следующий поезд отправляется в половине одиннадцатого.","Спросите, с какого пути отправляется поезд.","Hányadik vágányról indul?","С какого пути отправляется поезд?"},{"A kettes vágányról. Készpénzzel vagy kártyával fizet?","Со второго пути. Наличными или картой?","Скажите, что платите картой, и поблагодарите.","Kártyával fizetek, köszönöm.","Я плачу картой, спасибо."}},
  {{"Jó napot kívánok! Mit szeretne?","Добрый день! Что вы хотели бы?","Скажите, что пришли за посылкой.","Egy csomagért jöttem.","Я пришёл за посылкой."},{"Megmutatná az értesítőt?","Не могли бы вы показать извещение?","Скажите, что оно у вас в телефоне.","Igen, itt van a telefonomon.","Да, вот оно на моём телефоне."},{"Kérem a személyi igazolványát is!","Покажите, пожалуйста, также удостоверение личности!","Передайте удостоверение и спросите, где расписаться.","Tessék. Hol kell aláírnom?","Вот, пожалуйста. Где мне расписаться?"},{"Itt, kérem. A csomagot már kifizették.","Здесь, пожалуйста. Посылка уже оплачена.","Поблагодарите и попрощайтесь.","Köszönöm szépen! Viszontlátásra!","Большое спасибо! До свидания!"}},
  {{"Üdvözlöm! Ma kezd nálunk?","Здравствуйте! Вы сегодня начинаете у нас работать?","Ответьте утвердительно и представьтесь.","Igen, ma kezdek. A nevem Anna.","Да, сегодня начинаю. Меня зовут Анна."},{"Örülök, hogy megismerhetem. Itt van az első feladat.","Приятно познакомиться. Вот первое задание.","Скажите, что не всё понятно, и попросите помощи.","Nem értek mindent. Segítene, kérem?","Я не всё понимаю. Не могли бы вы помочь?"},{"Persze. Először ezt a lapot kell kitölteni.","Конечно. Сначала нужно заполнить этот лист.","Спросите, где найти ручку.","Hol találok tollat?","Где я могу найти ручку?"},{"Az asztalon van egy toll. Szóljon, ha elkészült!","На столе есть ручка. Скажите, когда закончите!","Скажите, что поняли, и поблагодарите.","Rendben, értem. Köszönöm a segítséget!","Хорошо, понимаю. Спасибо за помощь!"}},
  {{"Mióta keres lakást, és milyen környéken szeretne lakni?","Как давно вы ищете квартиру и в каком районе хотели бы жить?","Объясните, что ищете квартиру уже месяц и хотите жить недалеко от работы.","Már egy hónapja keresek lakást. Lehetőleg a munkahelyem közelében szeretnék lakni.","Я ищу квартиру уже месяц. Желательно жить недалеко от работы."},{"A lakbér százhatvanezer forint havonta, a rezsi külön fizetendő.","Аренда составляет 160 тысяч форинтов в месяц, коммунальные расходы оплачиваются отдельно.","Уточните, сколько обычно стоят коммунальные услуги зимой.","Meg tudná mondani, hogy télen átlagosan mennyi a rezsi?","Не могли бы вы сказать, сколько в среднем стоят коммунальные услуги зимой?"},{"Két havi kauciót kérek, és legalább egy évre adnám ki a lakást.","Я прошу залог в размере двух месячных арендных плат и хотел бы сдать квартиру минимум на год.","Спросите, при каких условиях возвращают залог.","Milyen feltételekkel kapom vissza a kauciót a bérleti időszak végén?","На каких условиях я получу залог обратно в конце срока аренды?"},{"A szerződéstervezetet elküldhetem e-mailben.","Я могу отправить проект договора по электронной почте.","Попросите прислать проект заранее, чтобы успеть его прочитать.","Kérem, küldje el előre, hogy legyen időm átolvasni a szerződést.","Пожалуйста, пришлите его заранее, чтобы у меня было время прочитать договор."}},
  {{"Milyen ügyben érkezett hozzánk?","По какому вопросу вы к нам пришли?","Объясните, что хотите уточнить, какие документы нужны для подачи заявления.","Szeretném megtudni, milyen dokumentumokra van szükség a kérelem benyújtásához.","Я хотел бы узнать, какие документы нужны для подачи заявления."},{"Már kitöltötte a nyomtatványt?","Вы уже заполнили бланк?","Скажите, что заполнили большую часть, но не поняли один пункт.","A nagy részét kitöltöttem, de az egyik pontot nem értettem.","Большую часть я заполнил, но один пункт не понял."},{"Mutassa meg, melyik résznél akadt el!","Покажите, на каком месте у вас возникли трудности!","Попросите объяснить, какую информацию нужно здесь указать.","Elmagyarázná, hogy ide pontosan milyen adatot kell beírnom?","Не могли бы вы объяснить, какие именно данные нужно здесь указать?"},{"Van még kérdése a benyújtással kapcsolatban?","У вас есть ещё вопросы о подаче заявления?","Уточните, как можно узнать о результате рассмотрения.","Hogyan tudok majd érdeklődni a kérelem elbírálásának eredményéről?","Как я смогу узнать о результате рассмотрения заявления?"}},
  {{"A megrendelő péntekre szeretné megkapni a teljes anyagot. Tudjuk tartani a határidőt?","Заказчик хочет получить все материалы к пятнице. Мы сможем уложиться в срок?","Объясните, почему срок рискован, и предложите разделить работу на этапы.","A jelenlegi kapacitásunkkal kockázatos lenne péntekre mindent vállalni. Azt javaslom, hogy két ütemben adjuk át az anyagot.","При наших нынешних возможностях рискованно обещать всё к пятнице. Предлагаю передать материалы в два этапа."},{"Attól tartok, hogy a megrendelő nem fogadná el a részleges teljesítést.","Боюсь, заказчик не согласится на частичное выполнение.","Признайте опасение коллеги, но объясните преимущества прозрачного общения.","Értem az aggályodat, de szerintem jobb előre jelezni a kockázatot, mint az utolsó pillanatban magyarázkodni.","Понимаю твоё опасение, но, по-моему, лучше предупредить о риске заранее, чем оправдываться в последний момент."},{"Milyen alternatívát tudnánk felajánlani?","Какую альтернативу мы могли бы предложить?","Предложите определить приоритеты вместе с заказчиком.","Egyeztethetnénk a megrendelővel, mely részek a legsürgősebbek, és azokat készítenénk el elsőként.","Мы могли бы согласовать с заказчиком, какие части наиболее срочные, и выполнить их в первую очередь."},{"Rendben, akkor foglaljuk össze a javaslatot!","Хорошо, тогда давайте подытожим предложение!","Кратко сформулируйте компромисс и следующий шаг.","Péntekig elkészítjük a sürgős részeket, a többire pedig új határidőt javaslunk. Ma még egyeztetek a megrendelővel.","К пятнице подготовим срочные части, а для остальных предложим новый срок. Сегодня я ещё свяжусь с заказчиком."}},
  {{"Miben tudok segíteni a megrendelésével kapcsolatban?","Чем могу помочь в связи с вашим заказом?","Спокойно объясните, что получили не тот товар, который заказали.","Azért keresem önöket, mert a kiszállított termék nem egyezik azzal, amelyet megrendeltem.","Я обращаюсь к вам, потому что доставленный товар не соответствует тому, который я заказал."},{"Elnézést kérünk a kellemetlenségért. Tudna küldeni egy fényképet?","Приносим извинения за неудобства. Не могли бы вы отправить фотографию?","Согласитесь и уточните, какие дополнительные сведения нужны.","Természetesen küldök fényképet. Szükségük van ezen kívül a rendelési számra vagy más adatra is?","Конечно, я отправлю фотографию. Кроме этого, вам нужен номер заказа или другие данные?"},{"A csere várhatóan egy hétig tartana.","Замена, вероятно, займёт неделю.","Объясните, почему срок неудобен, и вежливо спросите о другой возможности.","Sajnos ez nekem túl hosszú idő, mert hétvégén szükségem lenne a termékre. Van esetleg gyorsabb megoldás?","К сожалению, для меня это слишком долго, потому что товар нужен на выходных. Возможно ли более быстрое решение?"},{"Megvizsgáljuk, tudunk-e korábbi kiszállítást biztosítani.","Мы проверим, сможем ли обеспечить более раннюю доставку.","Попросите письменное подтверждение и поблагодарите за сотрудничество.","Kérem, írásban is erősítsék meg, mire számíthatok. Köszönöm az együttműködésüket.","Пожалуйста, подтвердите письменно, на что я могу рассчитывать. Спасибо за сотрудничество."}}
 };
 void roleplayMenu(){
  stopStudy();stopAudio();home=true;panel="dialogue-menu";LinearLayout l=screen();
  l.addView(label("Диалоги по ролям · Szerepjáték",25));
  l.addView(label("Ведите разговор по-венгерски. Собеседник говорит первым. При необходимости откройте русский перевод и подсказку. Скажите ответ вслух и сравните с образцом. Микрофон не используется.",16));
  l.addView(label("A1–A2 · Начальный уровень",20));
  for(int i=0;i<4;i++){final int topic=i;button(l,ROLE_TITLES[i],()->roleplayTurn(topic,0,0,false));}
  l.addView(label("B1–B2 · Продвинутые ситуации",20));
  for(int i=4;i<ROLE_TITLES.length;i++){final int topic=i;button(l,ROLE_TITLES[i],()->roleplayTurn(topic,0,0,false));}
  button(l,"← Beszédgyakorlás",()->speakingMenu());
 }
 void roleplayTurn(int topic,int pos,int confident,boolean reveal){
  boolean done=pos>=ROLE_TURNS[topic].length;panel=done?"dialogue-result":"dialogue-practice";if(done)stopStudy();else startStudy();
  LinearLayout l=screen();l.addView(label(ROLE_TITLES[topic],24));
  if(done){prefs.edit().putInt("roleplay-last-"+topic,confident).apply();l.addView(label("Диалог завершён · A párbeszéd véget ért",23));l.addView(label("Самостоятельные ответы (самооценка): "+confident+" / "+ROLE_TURNS[topic].length,18));l.addView(label("Попробуйте ещё раз без подсказок. Это самооценка, не автоматическая проверка речи.",16));button(l,"Ещё раз · Újra",()->roleplayTurn(topic,0,0,false));button(l,"← Диалоги · Párbeszédek",()->roleplayMenu());return;}
  String[] turn=ROLE_TURNS[topic][pos];l.addView(label((pos+1)+" / "+ROLE_TURNS[topic].length,16));
  l.addView(label("Собеседник · Beszélgetőpartner",16));
  if(topic<4){translatedStudyLines(l,turn[0],turn[1]);pronunciation(l,turn[0]);}
  else{
   l.addView(label(turn[0],23));pronunciation(l,turn[0]);
  TextView translation=label(turn[1],18);translation.setVisibility(View.GONE);
  final Button[] toggle=new Button[1];toggle[0]=button(l,"Показать перевод",()->{boolean show=translation.getVisibility()!=View.VISIBLE;translation.setVisibility(show?View.VISIBLE:View.GONE);toggle[0].setText(show?"Скрыть перевод":"Показать перевод");});l.addView(translation);
  }
  l.addView(label("Ваш ответ · Te következel",19));l.addView(label(turn[2],19));l.addView(label("Скажите ответ вслух по-венгерски.",16));
  if(!reveal)button(l,"Показать образец · Mintamondat",()->roleplayTurn(topic,pos,confident,true));
  else{if(topic<4)translatedStudyLines(l,turn[3],turn[4]);else{l.addView(label(turn[3],23));l.addView(label(turn[4],18));}button(l,"▶ Слушать образец · Mintamondat",()->speakHungarian(turn[3],1f));l.addView(label("Другие правильные формулировки тоже подходят.",15));button(l,"Да, самостоятельно · Önállóan ment",()->roleplayTurn(topic,pos+1,confident+1,false));button(l,"Нужно повторить · Még gyakorlom",()->roleplayTurn(topic,pos+1,confident,false));}
  button(l,"Закончить · Befejezés",()->roleplayMenu());
 }
 void backupMenu(){
  panel="backup";LinearLayout l=screen();l.addView(label("Резервная копия · Biztonsági mentés",24));
  l.addView(label("Сохраняются заметки, словарь, закладки и статистика приложения. Ответы в онлайн-уроках в этот файл не входят. Файл не зашифрован: не публикуйте его.",16));
  l.addView(label("Az alkalmazás saját jegyzeteit, szótárát, könyvjelzőit és statisztikáit menti. A webes leckék válaszai nem kerülnek bele. A fájl nincs titkosítva.",16));
  button(l,"Сохранить копию · Mentés",()->createBackup.launch("tanmuhely-"+today()+".json"));
  button(l,"Восстановить из файла · Visszaállítás",()->chooseBackup.launch(new String[]{"application/json","text/plain","application/octet-stream"}));
  button(l,"← Главная",()->home());
 }
 boolean backupTextKey(String key){return key.equals("preferred-level")||key.equals("notes")||key.equals("marks")||key.equals("personal-vocab")||key.equals("last")||key.equals("last-language")||key.equals("last-culture");}
 int offlineMax(String key){for(int i=0;i<ROLE_TURNS.length;i++)if(key.equals("roleplay-last-"+i))return ROLE_TURNS[i].length;for(OfflineTopic t:OFFLINE)if(key.equals("offline-best-"+t.title))return t.quiz.length;else if(key.equals("offline-position-"+t.title))return t.lines.length-1;else if(key.equals("offline-mistakes-"+t.title))return (1<<t.quiz.length)-1;else if(key.equals("listening-best-"+t.title)||key.equals("sentence-best-"+t.title))return 3;return -1;}
 boolean backupDayKey(String key){return key.matches("study-ms-[0-9]{4}-[0-9]{2}-[0-9]{2}");}
 Map<String,?> snapshot(){return prefs.getAll();}
 void backupToast(String msg){runOnUiThread(()->{if(!isFinishing()&&!isDestroyed())Toast.makeText(this,msg,Toast.LENGTH_LONG).show();});}
 void exportBackup(Uri uri){
  Map<String,?> saved=snapshot();io.execute(()->{
   try{
    JSONObject values=new JSONObject();for(Map.Entry<String,?> item:saved.entrySet()){
     String key=item.getKey();if(backupTextKey(key)||backupDayKey(key)||key.equals("daily-goal")||key.equals("weekly-goal")||key.equals("text-percent")||key.equals("dark-mode")||offlineMax(key)>=0)values.put(key,item.getValue());
    }
    byte[] data=new JSONObject().put("format",BACKUP_SCHEMA).put("version",1).put("data",values).toString().getBytes(StandardCharsets.UTF_8);
    if(data.length>BACKUP_LIMIT)throw new IllegalArgumentException();
    try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){if(out==null)throw new java.io.IOException();out.write(data);}
    backupToast("Копия сохранена · A mentés elkészült.");
   }catch(Exception e){backupToast("Не удалось сохранить копию. Проверьте выбранное место и размер файла.");}
  });
 }
 void importBackup(Uri uri){
  io.execute(()->{
   try{
    byte[] content;try(InputStream in=getContentResolver().openInputStream(uri);ByteArrayOutputStream out=new ByteArrayOutputStream()){
     if(in==null)throw new java.io.IOException();
     byte[] buffer=new byte[8192];int n;while((n=in.read(buffer))!=-1){if(n==0||out.size()+n>BACKUP_LIMIT)throw new java.io.IOException();out.write(buffer,0,n);}content=out.toByteArray();
    }
    JSONObject doc=new JSONObject(new String(content,StandardCharsets.UTF_8));JSONObject data=doc.getJSONObject("data");
    if(!BACKUP_SCHEMA.equals(doc.getString("format"))||doc.getInt("version")!=1)throw new JSONException("schema");
    JSONObject clean=new JSONObject();java.util.Iterator<String> keys=data.keys();while(keys.hasNext()){
     String k=keys.next();Object v=data.get(k);
     if(backupTextKey(k)){if(!(v instanceof String))throw new JSONException("text");String value=(String)v;
      if(k.equals("preferred-level")&&!validLevel(value))throw new JSONException("level");
      if(k.startsWith("last")&&!safe(Uri.parse(value)))throw new JSONException("link");
      if(k.equals("marks")||k.equals("personal-vocab")){JSONArray array=new JSONArray(value);if(array.length()>4000)throw new JSONException("size");
       for(int i=0;i<array.length();i++){JSONObject row=array.getJSONObject(i);
        if(k.equals("marks")&&!safe(Uri.parse(row.getString("url"))))throw new JSONException("link");
        if(k.equals("personal-vocab")&&(row.getString("hu").isEmpty()||row.getString("ru").isEmpty()||row.getString("hu").length()>240||row.getString("ru").length()>240||row.optString("example").length()>240||row.optInt("stage",0)<0||row.optInt("stage",0)>5||row.getString("id").isEmpty()))throw new JSONException("word");
       }
      }
      clean.put(k,value);
     }else if(k.equals("daily-goal")){int vInt=data.getInt(k);if(vInt<1||vInt>120)throw new JSONException("goal");clean.put(k,vInt);}
     else if(k.equals("weekly-goal")){int n=data.getInt(k);if(n!=30&&n!=60&&n!=90&&n!=120&&n!=150)throw new JSONException("weekly goal");clean.put(k,n);}
     else if(k.equals("dark-mode")){int n=data.getInt(k);if(n!=0&&n!=1)throw new JSONException("appearance");clean.put(k,n);}
     else if(k.equals("text-percent")){int n=data.getInt(k);if(n!=100&&n!=115&&n!=130)throw new JSONException("text size");clean.put(k,n);}
     else if(offlineMax(k)>=0){int n=data.getInt(k);if(n<0||n>offlineMax(k))throw new JSONException("offline score");clean.put(k,n);}
     else if(backupDayKey(k)){long vLong=data.getLong(k);if(vLong<0||vLong>172800000L)throw new JSONException("time");clean.put(k,vLong);}
    }
    runOnUiThread(()->{if(isFinishing()||isDestroyed())return;new AlertDialog.Builder(this).setTitle("Восстановить копию?").setMessage("Текущие заметки, словарь, закладки и статистика приложения будут заменены. Данные онлайн-уроков останутся без изменений.").setNegativeButton("Отмена",null).setPositiveButton("Восстановить",(d,w)->applyBackup(clean)).show();});
   }catch(Exception e){backupToast("Это не поддерживаемая копия или файл повреждён. Текущие данные сохранены.");}
  });
 }
 void applyBackup(JSONObject data){
  SharedPreferences.Editor edit=prefs.edit();
  for(String k:prefs.getAll().keySet())if(backupTextKey(k)||backupDayKey(k)||k.equals("daily-goal")||offlineMax(k)>=0)edit.remove(k);
  java.util.Iterator<String> keys=data.keys();while(keys.hasNext()){
   String k=keys.next();if(backupTextKey(k))edit.putString(k,data.optString(k));else if(backupDayKey(k))edit.putLong(k,data.optLong(k));else if(k.equals("daily-goal"))edit.putInt(k,data.optInt(k,15));else if(k.equals("weekly-goal"))edit.putInt(k,data.optInt(k,60));else if(k.equals("dark-mode"))edit.putInt(k,data.optInt(k,0));else if(k.equals("text-percent"))edit.putInt(k,data.optInt(k,100));else if(offlineMax(k)>=0)edit.putInt(k,data.optInt(k,0));
  }
  edit.apply();backupToast("Копия восстановлена · Visszaállítva.");home();
 }
 JSONArray words(){try{return new JSONArray(prefs.getString("personal-vocab","[]"));}catch(Exception e){return new JSONArray();}}
 void saveWords(JSONArray a){prefs.edit().putString("personal-vocab",a.toString()).apply();}
 void vocabMenu(){
  stopStudy();home=true;panel="vocab";LinearLayout l=screen();l.addView(label("Мой словарь · Saját szótár",25));
  JSONArray a=words();int due=0;long now=System.currentTimeMillis();
  for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&o.optLong("due",0)<=now)due++;}
  l.addView(label("Слов: "+a.length()+" · К повторению: "+due,18));
  button(l,"Добавить слово · Új szó",()->wordEditor(null));
  if(a.length()>0){button(l,"Повторить трудные слова · Ismétlés",()->startReview(false));button(l,"Все карточки · Összes kártya",()->startReview(true));button(l,"Написать по-венгерски · Írásgyakorlás",()->startWriting());}
  else l.addView(label("Запишите слово или выражение по-венгерски и его русский перевод. Затем повторяйте карточки даже без интернета.",16));
  EditText search=new EditText(this);search.setTextSize(readable(17));styleInput(search);search.setSingleLine(true);search.setHint("Поиск · Keresés");l.addView(search);
  LinearLayout results=new LinearLayout(this);results.setOrientation(LinearLayout.VERTICAL);l.addView(results);
  renderWords(results,"");
  search.addTextChangedListener(new android.text.TextWatcher(){public void beforeTextChanged(CharSequence t,int a,int b,int c){}public void onTextChanged(CharSequence t,int a,int b,int c){renderWords(results,t.toString());}public void afterTextChanged(android.text.Editable e){}});
  button(l,"← Главная",()->home());
 }
 void renderWords(LinearLayout l,String query){
  l.removeAllViews();String q=query.trim().toLowerCase(Locale.ROOT);JSONArray a=words();int shown=0;
  for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o==null)continue;String hu=o.optString("hu"),ru=o.optString("ru");if(!q.isEmpty()&&!((hu+" "+ru).toLowerCase(Locale.ROOT).contains(q)))continue;shown++;
   button(l,hu+" — "+ru,()->wordEditor(o));}
  if(shown==0&&!q.isEmpty())l.addView(label("Ничего не найдено.",16));
 }
 EditText wordInput(LinearLayout l,String hint,String value){EditText e=new EditText(this);e.setTextSize(readable(17));styleInput(e);e.setMinHeight(dp(48));e.setHint(hint);e.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);e.setText(value);e.setFilters(new android.text.InputFilter[]{new android.text.InputFilter.LengthFilter(240)});l.addView(e);return e;}
 void wordEditor(JSONObject original){
  panel="word";LinearLayout l=screen();l.addView(label(original==null?"Новое слово · Új szó":"Редактировать · Szerkesztés",24));
  EditText hu=wordInput(l,"Венгерское слово",original==null?"":original.optString("hu"));
  EditText ru=wordInput(l,"Русский перевод",original==null?"":original.optString("ru"));
  EditText ex=wordInput(l,"Пример (необязательно)",original==null?"":original.optString("example"));
  button(l,"▶ Слушать слово · Meghallgatás",()->speakHungarian(hu.getText().toString(),1f));
  button(l,"Сохранить · Mentés",()->{
   String h=hu.getText().toString().trim(),r=ru.getText().toString().trim();if(h.isEmpty()||r.isEmpty()){Toast.makeText(this,"Заполните слово и перевод.",Toast.LENGTH_SHORT).show();return;}
   JSONArray old=words(),next=new JSONArray();String id=original==null?UUID.randomUUID().toString():original.optString("id");
   for(int i=0;i<old.length();i++){JSONObject o=old.optJSONObject(i);if(o==null)continue;if(!id.equals(o.optString("id"))&&h.equalsIgnoreCase(o.optString("hu"))&&r.equalsIgnoreCase(o.optString("ru"))){Toast.makeText(this,"Такая карточка уже есть.",Toast.LENGTH_SHORT).show();return;}if(!id.equals(o.optString("id")))next.put(o);}
   try{boolean unchanged=original!=null&&h.equals(original.optString("hu"))&&r.equals(original.optString("ru"));next.put(new JSONObject().put("id",id).put("hu",h).put("ru",r).put("example",ex.getText().toString().trim()).put("due",unchanged?original.optLong("due"):0).put("stage",unchanged?original.optInt("stage"):0));saveWords(next);vocabMenu();}catch(JSONException e){Toast.makeText(this,"Не удалось сохранить.",Toast.LENGTH_SHORT).show();}
  });
  if(original!=null)button(l,"Удалить · Törlés",()->new AlertDialog.Builder(this).setMessage("Удалить эту карточку?").setNegativeButton("Отмена",null).setPositiveButton("Удалить",(d,w)->{JSONArray a=words(),b=new JSONArray();for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&!original.optString("id").equals(o.optString("id")))b.put(o);}saveWords(b);vocabMenu();}).show());
  button(l,"← Словарь",()->vocabMenu());
 }
 void startReview(boolean all){
  ArrayList<JSONObject> cards=new ArrayList<>();JSONArray a=words();long now=System.currentTimeMillis();
  for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&(all||o.optLong("due",0)<=now))cards.add(o);}
  if(cards.isEmpty()){Toast.makeText(this,"Сегодня всё повторено. Можно открыть все карточки.",Toast.LENGTH_LONG).show();return;}
  if(all)Collections.shuffle(cards);else Collections.sort(cards,(a1,b1)->Long.compare(a1.optLong("due",0),b1.optLong("due",0)));if(cards.size()>20)cards=new ArrayList<>(cards.subList(0,20));reviewCard(cards,0,0,false);
 }
 void reviewCard(ArrayList<JSONObject> cards,int index,int known,boolean reveal){
  panel="review";if(index<cards.size())startStudy();else stopStudy();LinearLayout l=screen();l.addView(label("Повторение · Ismétlés",24));
  if(index>=cards.size()){panel="review-result";l.addView(label("Готово! Знали: "+known+" / "+cards.size(),23));l.addView(label("Трудные слова вернутся к повторению раньше.",16));button(l,"← Словарь",()->vocabMenu());return;}
  JSONObject o=cards.get(index);l.addView(label((index+1)+" / "+cards.size(),16));l.addView(label(o.optString("hu"),32));pronunciation(l,o.optString("hu"));
  if(!reveal)button(l,"Показать перевод · Fordítás",()->reviewCard(cards,index,known,true));
  else{l.addView(label(o.optString("ru"),25));if(!o.optString("example").isEmpty()){l.addView(label(o.optString("example"),17));button(l,"▶ Слушать пример · Példamondat",()->speakHungarian(o.optString("example"),1f));}button(l,"Не помню · Nem tudtam",()->{rateWord(o,false);reviewCard(cards,index+1,known,false);});button(l,"Знаю · Tudtam",()->{rateWord(o,true);reviewCard(cards,index+1,known+1,false);});}
  button(l,"Закончить · Befejezés",()->vocabMenu());
 }
 void startWriting(){
  ArrayList<JSONObject> cards=new ArrayList<>();JSONArray a=words();
  for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null)cards.add(o);}
  Collections.shuffle(cards);if(cards.size()>20)cards=new ArrayList<>(cards.subList(0,20));writingCard(cards,0,0);
 }
 String normalized(String text){return Normalizer.normalize(text.trim().toLowerCase(Locale.ROOT).replaceAll("\\s+"," "),Normalizer.Form.NFC);}
 void writingCard(ArrayList<JSONObject> cards,int index,int score){
  panel="writing";if(index<cards.size())startStudy();else stopStudy();LinearLayout l=screen();l.addView(label("Írásgyakorlás · Письмо",24));
  if(index>=cards.size()){panel="writing-result";l.addView(label("Результат: "+score+" / "+cards.size(),25));button(l,"← Словарь",()->vocabMenu());return;}
  JSONObject o=cards.get(index);l.addView(label((index+1)+" / "+cards.size(),16));l.addView(label("Напишите по-венгерски:",17));l.addView(label(o.optString("ru"),25));
  EditText input=wordInput(l,"Magyarul…","");input.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS);
  LinearLayout keys=new LinearLayout(this);keys.setOrientation(LinearLayout.HORIZONTAL);HorizontalScrollView scroll=new HorizontalScrollView(this);scroll.addView(keys);l.addView(scroll);
  for(String letter:new String[]{"á","é","í","ó","ö","ő","ú","ü","ű"}){Button k=new Button(this);k.setAllCaps(false);k.setText(letter);k.setMinWidth(dp(44));k.setMinimumWidth(dp(44));k.setOnClickListener(v->{int a=Math.max(0,input.getSelectionStart()),b=Math.max(0,input.getSelectionEnd());input.getText().replace(Math.min(a,b),Math.max(a,b),letter);});keys.addView(k,new LinearLayout.LayoutParams(dp(48),dp(48)));}
  TextView feedback=label("",18);l.addView(feedback);LinearLayout actions=new LinearLayout(this);actions.setOrientation(LinearLayout.VERTICAL);l.addView(actions);
  button(actions,"Проверить · Ellenőrzés",()->finishWritingAnswer(cards,index,score,input,feedback,actions,false));
  button(actions,"Не знаю · Nem tudom",()->finishWritingAnswer(cards,index,score,input,feedback,actions,true));
  button(l,"Закончить · Befejezés",()->vocabMenu());
 }
 void finishWritingAnswer(ArrayList<JSONObject> cards,int index,int score,EditText input,TextView feedback,LinearLayout actions,boolean skip){
  String attempt=input.getText().toString();if(!skip&&attempt.trim().isEmpty()){feedback.setText("Введите ответ.");return;}
  JSONObject o=cards.get(index);boolean correct=!skip&&normalized(attempt).equals(normalized(o.optString("hu")));
  feedback.setText(correct?"Верно! · Helyes!":"Правильный вариант: "+o.optString("hu")+"\nПроверьте написание и долготу гласных. Другой вариант перевода может быть допустим.");
  input.setEnabled(false);actions.removeAllViews();rateWord(o,correct);
  button(actions,"▶ Слушать ответ · Meghallgatás",()->speakHungarian(o.optString("hu"),1f));
  button(actions,"Дальше · Tovább",()->writingCard(cards,index+1,score+(correct?1:0)));
 }
 void rateWord(JSONObject card,boolean known){
  JSONArray a=words();int stage=known?Math.min(5,card.optInt("stage")+1):0;long[] delays={600000L,86400000L,259200000L,604800000L,1209600000L,2592000000L};
  for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o!=null&&card.optString("id").equals(o.optString("id"))){try{o.put("stage",stage);o.put("due",System.currentTimeMillis()+delays[stage]);}catch(JSONException ignored){}break;}}saveWords(a);
 }
 void progressSection(LinearLayout l,String title,String prefix,int maxPerTopic,Runnable action){
  int completed=0,points=0,possible=0,perfect=0;
  for(OfflineTopic t:OFFLINE){int max=maxPerTopic==0?t.quiz.length:maxPerTopic;int best=prefs.getInt(prefix+t.title,-1);if(best>=0){completed++;points+=Math.min(max,best);possible+=max;if(best>=max)perfect++;}}
  l.addView(label(title,21));
  l.addView(label("Тем с результатом: "+completed+" / "+OFFLINE.length+" · без ошибок: "+perfect,16));
  if(possible==0)l.addView(label("Пока нет завершённых заданий.",16));
  else{l.addView(label("Лучшие результаты в пройденных темах: "+points+" / "+possible,17));ProgressBar bar=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);bar.setMax(possible);bar.setProgress(points);l.addView(bar);}
  button(l,"Практика · Gyakorlás",action);
 }
 void weeklyGoalMenu(){
  stopStudy();stopAudio();home=true;panel="weekly-goal";LinearLayout l=screen();
  l.addView(label("Цель на 7 дней · Heti cél",25));
  l.addView(label("Текущая цель: "+weeklyGoal()+" мин.",18));
  l.addView(label("Выберите время на последние семь дней, включая сегодня. Это личная цель, а не обязательный план.",16));
  for(int n:new int[]{30,60,90,120,150})button(l,n+" мин.",()->{prefs.edit().putInt("weekly-goal",n).apply();weeklyGoalMenu();}).setEnabled(n!=weeklyGoal());
  button(l,"← Моя практика · Napi cél",()->studyMenu());
 }
 void progressMenu(){
  stopStudy();stopAudio();home=true;panel="progress";LinearLayout l=screen();
  l.addView(label("Мои результаты · Fejlődési napló",25));
  l.addView(label("Здесь видны результаты локальных заданий. Онлайн-курс и официальный уровень языка не оцениваются.",16));
  long seconds=studySeconds(today());int active=0;long sum=0;Calendar day=Calendar.getInstance();
  for(int i=0;i<7;i++){long sec=studySeconds(dayKey(day));sum+=sec;if(sec>=60)active++;day.add(Calendar.DAY_OF_YEAR,-1);}
  l.addView(label("Сегодня: "+seconds/60+" / "+goal()+" мин.",18));
  l.addView(label("За 7 дней: "+sum/60+" мин. · дней с минутой практики: "+active+" / 7",17));
  l.addView(label("Цель на 7 дней: "+weekSeconds()/60+" / "+weeklyGoal()+" мин.",17));
  button(l,"Моя практика · Napi cél",()->studyMenu());
  progressSection(l,"Чтение · Olvasás","offline-best-",0,()->offlineMenu(""));
  progressSection(l,"Аудирование · Hallásértés","listening-best-",3,()->listeningMenu());
  progressSection(l,"Фразы: совпадения с образцом · Egyezés a mintával","sentence-best-",3,()->sentenceMenu());
  l.addView(label("Разговор · Beszéd (самооценка)",21));
  int conversations=0,independent=0,turns=0;
  for(int i=0;i<ROLE_TURNS.length;i++){int last=prefs.getInt("roleplay-last-"+i,-1);if(last>=0){conversations++;independent+=Math.min(last,ROLE_TURNS[i].length);turns+=ROLE_TURNS[i].length;}}
  l.addView(label("Диалогов завершено: "+conversations+" / "+ROLE_TURNS.length,17));
  if(turns>0)l.addView(label("Самостоятельные ответы по вашей последней самооценке: "+independent+" / "+turns,17));
  else l.addView(label("Пока нет завершённых диалогов.",16));
  l.addView(label("Самооценка не является проверкой произношения или грамматики.",14));button(l,"Диалоги по ролям · Szerepjáték",()->roleplayMenu());
  l.addView(label("Словарь · Szókincs",21));l.addView(label("Карточек: "+words().length()+" · к повторению: "+dueCount(),17));button(l,"Мой словарь · Saját szótár",()->vocabMenu());
  l.addView(label("Работа над ошибками · Hibajavítás",21));l.addView(label("Вопросов для повторения: "+mistakeCount(),17));button(l,"Повторить ошибки · Hibák",()->mistakeMenu());
  button(l,"Что учить сегодня? · Mai ajánlás",()->dailyPlan());button(l,"← Главная",()->home());
 }
 void milestone(LinearLayout l,String name,boolean achieved,String detail){
  l.addView(label((achieved?"✓ ":"○ ")+name,18));l.addView(label(detail,15));
 }
 void milestones(LinearLayout l){
  int reading=0,listening=0,writing=0,dialogues=0;for(OfflineTopic t:OFFLINE){
   if(prefs.getInt("offline-best-"+t.title,-1)>=0)reading++;
   if(prefs.getInt("listening-best-"+t.title,-1)>=0)listening++;
   if(prefs.getInt("sentence-best-"+t.title,-1)>=0)writing++;
  }
  for(int i=0;i<ROLE_TURNS.length;i++)if(prefs.getInt("roleplay-last-"+i,-1)>=0)dialogues++;
  l.addView(label("Мои достижения · Mérföldkövek",22));
  l.addView(label("Это ориентиры для себя, а не соревнование. Нет штрафов за пропущенные дни.",16));
  milestone(l,"Первый шаг · Első lépés",reading>0,"Завершённые задания по чтению: "+reading+" / "+OFFLINE.length);
  milestone(l,"Слушаю по-венгерски · Hallásértés",listening>0,"Темы с результатом: "+listening+" / "+OFFLINE.length);
  milestone(l,"Строю фразы · Mondatalkotás",writing>0,"Темы с результатом: "+writing+" / "+OFFLINE.length);
  milestone(l,"Веду диалог · Párbeszéd",dialogues>0,"Завершённые диалоги: "+dialogues+" / "+ROLE_TURNS.length+" (самооценка)");
  milestone(l,"Мой словарь · Saját szótár",words().length()>=10,"Сохранённые карточки: "+words().length()+" · цель: 10");
 }
 void studyMenu(){
  stopStudy();home=true;panel="study";LinearLayout l=screen();l.addView(label("Моя практика · Napi gyakorlás",25));
  long seconds=studySeconds(today());int target=goal();l.addView(label("Сегодня: "+seconds/60+" из "+target+" мин.",20));
  ProgressBar p=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);p.setMax(target*60);p.setProgress((int)Math.min(target*60,seconds));l.addView(p);
  l.addView(label(seconds>=target*60?"Дневная цель достигнута!":"Небольшие ежедневные шаги помогают учиться.",17));
  button(l,"Изменить дневную цель · Napi cél módosítása",()->{String[] items={"5 мин.","10 мин.","15 мин.","20 мин.","30 мин."};int[] values={5,10,15,20,30};new AlertDialog.Builder(this).setTitle("Дневная цель").setItems(items,(d,i)->{prefs.edit().putInt("daily-goal",values[i]).apply();studyMenu();}).setNegativeButton("Отмена",null).show();});
  l.addView(label("Цель на 7 дней · Heti cél",21));
  int weekly=weeklyGoal();long week=weekSeconds();l.addView(label("За последние 7 дней: "+week/60+" / "+weekly+" мин.",18));
  ProgressBar wp=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);wp.setMax(weekly*60);wp.setProgress((int)Math.min(weekly*60L,week));l.addView(wp);
  l.addView(label(week>=weekly*60L?"Цель достигнута! Можно отдохнуть или продолжить.":"Выбирайте удобный ритм. Пропущенный день ничего не обнуляет.",16));
  button(l,"Изменить недельную цель · Heti cél módosítása",()->weeklyGoalMenu());
  l.addView(label("Последние 7 дней",20));Calendar day=Calendar.getInstance();long sum=0;
  for(int i=0;i<7;i++){String key=dayKey(day);long sec=studySeconds(key);sum+=sec;l.addView(label(key+"  ·  "+sec/60+" мин.",16));day.add(Calendar.DAY_OF_YEAR,-1);}
  l.addView(label("Всего за 7 дней: "+sum/60+" мин.",18));
  milestones(l);
  l.addView(label("Учитывается время открытого онлайн-урока и активных экранов локальных упражнений. Меню, экраны результатов и фон не учитываются. Это не оценка знаний.",14));
  l.addView(label("A megnyitott online leckében és a helyi gyakorlatok aktív képernyőjén töltött előtéridő számít. A menü, az eredményképernyő és a háttérben töltött idő nem.",14));
  button(l,"Мои результаты · Fejlődési napló",()->progressMenu());String previous=prefs.getString("last","");button(l,"Продолжить обучение · Folytatás",()->open(isResumeLesson(Uri.parse(previous))?previous:LANG));button(l,"← Главная",()->home());
 }
 String safeRetry(String url){return safe(Uri.parse(url))?url:(safe(Uri.parse(requestedLesson))?requestedLesson:LANG);}
 void showError(String url,boolean webRestart){
  stopStudy();failedUrl=safeRetry(url);loading.setVisibility(View.GONE);String target=failedUrl;
  if(web!=null)web.stopLoading();
  ScrollView scroll=new ScrollView(this);scroll.setFillViewport(true);
  errorPanel=new LinearLayout(this);errorPanel.setOrientation(LinearLayout.VERTICAL);errorPanel.setGravity(Gravity.CENTER_VERTICAL);errorPanel.setPadding(dp(24),dp(24),dp(24),dp(24));errorPanel.setBackgroundColor(pageColor());
  Uri retryUri=Uri.parse(target);
  boolean starter=("/magyar-orosz/"+STARTER_PATH).equals(retryUri.getPath());
  String failureTitle=starter?"Не удалось открыть урок с Анной":isSharedCatalog(retryUri)
   ? "Онлайн-каталог недоступен · A közös katalógus nem érhető el"
   : isCourseMap(Uri.parse(target))?"Карта курса недоступна · A lecketérkép nem érhető el"
   : webRestart?"Урок прервался · A lecke megszakadt":"Урок не загрузился · A lecke nem töltődött be";
  errorPanel.addView(label(failureTitle,22));
  errorPanel.addView(label(starter?"Попробуйте снова или выучите первое приветствие без интернета.":"Попробуйте снова. Можно продолжить без интернета: открыть мини-урок или свой словарь.",16));
  button(errorPanel,"↻ Повторить · Újrapróbálás",()->open(target));
  if(starter)primaryButton(errorPanel,"Первое приветствие без интернета",()->introExercise());
  button(errorPanel,"Без интернета · Offline leckék",()->offlineMenu(target));
  button(errorPanel,"Мой словарь · Saját szótár",()->{home();vocabMenu();});
  button(errorPanel,"Главная · Kezdőlap",()->home());
  scroll.addView(errorPanel);body.removeAllViews();body.addView(scroll,new FrameLayout.LayoutParams(-1,-1));
 }
 boolean safe(Uri u){if(u==null||!"https".equals(u.getScheme())||!HOST.equalsIgnoreCase(u.getHost())||u.getUserInfo()!=null||(u.getPort()!=-1&&u.getPort()!=443))return false;String p=u.getPath();return p!=null&&!p.contains("..")&&!p.contains("\\")&&(p.equals("/magyar-orosz")||p.startsWith("/magyar-orosz/")||p.equals("/magyar-kulturalis-ismeretek")||p.startsWith("/magyar-kulturalis-ismeretek/"));}
 void open(String url){
  if(!safe(Uri.parse(url)))return;stopAudio();
  requestedLesson=url;
  if(web==null){
   // CI may attach to debug builds only. Release keeps WebView tooling off.
   WebView.setWebContentsDebuggingEnabled((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE)!=0);
   web=new WebView(this);WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);s.setAllowFileAccess(false);s.setAllowContentAccess(false);s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);s.setMediaPlaybackRequiresUserGesture(true);s.setCacheMode(WebSettings.LOAD_DEFAULT);s.setSupportMultipleWindows(false);
   CookieManager.getInstance().setAcceptThirdPartyCookies(web,false);
   web.setWebChromeClient(new WebChromeClient(){
    @Override public void onProgressChanged(WebView w,int value){if(!home&&failedUrl.isEmpty()){loading.setProgress(value);loading.setVisibility(value<100?View.VISIBLE:View.GONE);}}
   });
   web.setWebViewClient(new WebViewClient(){
    @Override public boolean shouldOverrideUrlLoading(WebView w,WebResourceRequest r){return nav(r.getUrl(),r.isForMainFrame());}
    @Override public boolean shouldOverrideUrlLoading(WebView w,String u){return nav(Uri.parse(u),true);}
    @Override public void onPageFinished(WebView w,String u){
     Uri uri=Uri.parse(u);
     if(w==web&&w.getParent()==body&&!home&&isStudyPage(uri)&&failedUrl.isEmpty()){
      startStudy();
      // Supplemental sound and writing practice count as study but do not replace the course lesson.
      if(isResumeLesson(uri)){
       SharedPreferences.Editor e=prefs.edit().putString("last",u);if(u.startsWith(LANG))e.putString("last-language",u);else if(u.startsWith(CULT))e.putString("last-culture",u);e.apply();
      }
     }
    }
    @Override public void onPageStarted(WebView w,String u,android.graphics.Bitmap f){if(w!=web||w.getParent()!=body||home)return;stopStudy();if(safe(Uri.parse(u)))requestedLesson=u;failedUrl="";loading.setProgress(0);loading.setVisibility(View.VISIBLE);}
    @Override public void onReceivedError(WebView w,WebResourceRequest r,WebResourceError e){if(w==web&&r.isForMainFrame()&&!home&&failedUrl.isEmpty()){showError(r.getUrl().toString(),false);}}
    @Override public void onReceivedHttpError(WebView w,WebResourceRequest r,WebResourceResponse e){if(w==web&&r.isForMainFrame()&&!home&&failedUrl.isEmpty())showError(r.getUrl().toString(),false);}
    @RequiresApi(26) @Override public boolean onRenderProcessGone(WebView view,RenderProcessGoneDetail detail){
     if(view.getParent() instanceof ViewGroup)((ViewGroup)view.getParent()).removeView(view);
     boolean current=view==web;if(current)web=null;view.destroy();
     if(current&&!home&&!isFinishing()&&!isDestroyed())showError(requestedLesson,true);
     return true;
    }
   });
  }
  stopStudy();home=false;panel="web";failedUrl="";body.removeAllViews();body.addView(web,new FrameLayout.LayoutParams(-1,-1));web.onResume();applyWebText();web.loadUrl(url);
 }
 boolean nav(Uri u,boolean main){if(safe(u))return false;if(main&&"https".equals(u.getScheme()))try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(Exception ignored){}return true;}
 void back(){stopAudio();if(!failedUrl.isEmpty()&&!home){failedUrl="";home();return;}if(!home&&web!=null&&web.canGoBack())web.goBack();else if(panel.equals("weekly-goal"))studyMenu();else if(panel.equals("reader"))readerMenu();else if(panel.equals("reader-menu"))offlineMenu(retryFromOffline);else if(panel.equals("reading-settings")||panel.equals("appearance"))settingsMenu();else if(panel.equals("intro-levels")||panel.equals("intro-exercise"))welcome();else if(panel.equals("welcome"))finishIntro("");else if(panel.equals("dialogue-practice")||panel.equals("dialogue-result"))roleplayMenu();else if(panel.equals("speaking-practice")||panel.equals("speaking-result"))leaveSpeaking();else if(panel.equals("dialogue-menu"))speakingMenu();else if(panel.equals("sentence-practice")||panel.equals("sentence-result"))sentenceMenu();else if(panel.equals("listening")||panel.equals("listening-result")||panel.equals("listening-reader"))listeningMenu();else if(panel.equals("mistake-practice")||panel.equals("mistake-result"))mistakeMenu();else if(panel.equals("feedback")||panel.equals("privacy"))help();else if(panel.equals("word")||panel.equals("review")||panel.equals("writing")||panel.equals("review-result")||panel.equals("writing-result"))vocabMenu();else if(panel.equals("offline-line")||panel.equals("offline-quiz")||panel.equals("offline-result")||panel.equals("offline-resume"))offlineMenu(retryFromOffline);else if(!home||!panel.equals("home"))home();else finish();}
 
 JSONArray marks(){try{return new JSONArray(prefs.getString("marks","[]"));}catch(Exception e){return new JSONArray();}}
 void saveBookmark(){if(home||web==null||!safe(Uri.parse(web.getUrl()==null?"":web.getUrl())))return;JSONArray a=marks();String url=web.getUrl();for(int i=0;i<a.length();i++){JSONObject item=a.optJSONObject(i);if(item!=null&&url.equals(item.optString("url"))){Toast.makeText(this,"Уже сохранено",Toast.LENGTH_SHORT).show();return;}}try{a.put(new JSONObject().put("url",url).put("title",web.getTitle()==null?url:web.getTitle()));prefs.edit().putString("marks",a.toString()).apply();Toast.makeText(this,"Сохранено",Toast.LENGTH_SHORT).show();}catch(Exception ignored){}}
 void bookmarks(){panel="bookmarks";LinearLayout l=screen();l.addView(label("Kedvencek · Закладки",24));JSONArray a=marks();if(a.length()==0)l.addView(label("Нет закладок. Нажмите ☆ на странице урока.",16));for(int i=0;i<a.length();i++){JSONObject o=a.optJSONObject(i);if(o==null)continue;String u=o.optString("url");if(safe(Uri.parse(u))){button(l,o.optString("title",u),()->open(u));button(l,"Удалить закладку · Törlés",()->{JSONArray remaining=new JSONArray();JSONArray old=marks();for(int k=0;k<old.length();k++){JSONObject m=old.optJSONObject(k);if(m!=null&&!u.equals(m.optString("url")))remaining.put(m);}prefs.edit().putString("marks",remaining.toString()).apply();bookmarks();});}}button(l,"← Главная",()->home());}
 void notes(){panel="notes";LinearLayout l=screen();l.addView(label("Jegyzeteim · Мои заметки",24));EditText e=new EditText(this);e.setTextSize(readable(17));styleInput(e);e.setGravity(Gravity.TOP);e.setInputType(InputType.TYPE_CLASS_TEXT|InputType.TYPE_TEXT_FLAG_MULTI_LINE|InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);e.setHint("Мои слова и примеры");e.setMinLines(6);e.setText(prefs.getString("notes",""));l.addView(e);button(l,"Mentés · Сохранить",()->{prefs.edit().putString("notes",e.getText().toString()).apply();Toast.makeText(this,"Сохранено",Toast.LENGTH_SHORT).show();});e.setSelectAllOnFocus(false);e.addTextChangedListener(new android.text.TextWatcher(){public void beforeTextChanged(CharSequence s,int start,int count,int after){}public void onTextChanged(CharSequence s,int start,int before,int count){prefs.edit().putString("notes",s.toString()).apply();}public void afterTextChanged(android.text.Editable s){}});button(l,"← Главная",()->home());}
 @Override protected void onSaveInstanceState(Bundle b){super.onSaveInstanceState(b);if(!home){String url=!failedUrl.isEmpty()?failedUrl:web==null?requestedLesson:web.getUrl();if(url!=null&&safe(Uri.parse(url)))b.putString("url",url);}}
 @Override protected void onPause(){foreground=false;stopStudy();stopAudio();super.onPause();if(web!=null)web.onPause();}
 @Override protected void onResume(){super.onResume();foreground=true;if(isOfflineStudy())startStudy();if(web!=null&&!home){web.onResume();Uri uri=Uri.parse(web.getUrl()==null?"":web.getUrl());if(web.getProgress()==100&&failedUrl.isEmpty()&&isStudyPage(uri))startStudy();}}
 @Override protected void onDestroy(){io.shutdown();stopStudy();if(tts!=null){tts.stop();tts.shutdown();tts=null;}if(web!=null){body.removeView(web);web.destroy();}super.onDestroy();}
}
