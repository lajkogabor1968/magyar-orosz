"""Install a build in an isolated emulator; exercise genuine native screens."""
from pathlib import Path
import re
import subprocess as sp
import sys
import time
import xml.etree.ElementTree as ET

from android_online import smoke_online

PKG = "hu.lajkogabor.tanmuhely"
ROOT = Path(sys.argv[2])
ROOT.mkdir(parents=True, exist_ok=True)
APK = sys.argv[1]
XML_DEVICE = "/data/local/tmp/tanmuhely-smoke.xml"

def adb(*args, timeout=30):
    return sp.check_output(["adb", *args], stderr=sp.STDOUT, timeout=timeout)

def shell(*args, timeout=30):
    return adb("shell", *args, timeout=timeout)

def log(text):
    print(text, flush=True)
    with (ROOT / "result.txt").open("a", encoding="utf-8") as f:
        f.write(text + "\n")

def view():
    for _ in range(3):
        try:
            shell("rm", "-f", XML_DEVICE)
            shell("uiautomator", "dump", XML_DEVICE, timeout=18)
            data = adb("exec-out", "cat", XML_DEVICE)
            (ROOT / "last-ui.xml").write_bytes(data)
            return list(ET.fromstring(data).iter("node"))
        except (ET.ParseError, sp.SubprocessError):
            time.sleep(.5)
    raise RuntimeError("Unable to read fresh Android UI hierarchy")

def match(nodes, text, key="text"):
    return next((n for n in nodes if n.get(key, "").casefold() == text.casefold() and n.get("visible-to-user") != "false"), None)

def visible(text, *, scroll=False, timeout=25):
    until = time.monotonic() + timeout
    while time.monotonic() < until:
        try:
            n = match(view(), text)
            if n is not None:
                return n
        except (ET.ParseError, sp.SubprocessError, RuntimeError):
            pass
        if scroll:
            shell("input", "swipe", "420", "1470", "420", "820", "300")
        else:
            time.sleep(.35)
    try:
        observed = [n.get("text") for n in view() if n.get("text")]
    except (RuntimeError, sp.SubprocessError):
        observed = []
    raise AssertionError(f"Not visible: {text}; current visible text: {observed}")

def hit(node):
    x1, y1, x2, y2 = map(int, re.findall(r"\d+", node.get("bounds", "")))
    shell("input", "tap", str((x1+x2)//2), str((y1+y2)//2))

def tap(text, *, scroll=False):
    hit(visible(text, scroll=scroll))

def toggle_translation(phrase, *, show=True):
    action = "Показать перевод" if show else "Скрыть перевод"
    target = f"{action}: {phrase}"
    for _ in range(10):
        node = match(view(), target, key="content-desc")
        if node is not None:
            hit(node)
            return
        shell("input", "swipe", "420", "1470", "420", "820", "300")
    raise AssertionError(f"Translation control not visible: {target}")

def check_split_ticket_line():
    greeting = "Jó napot kívánok!"
    ticket = "Egy jegyet szeretnék Szegedre."
    greeting_ru = "Добрый день!"
    ticket_ru = "Я хотел бы купить билет в Сегед."
    visible(greeting)
    visible(ticket)
    nodes = view()
    assert match(nodes, greeting_ru) is None and match(nodes, ticket_ru) is None
    toggle_translation(greeting)
    visible(greeting_ru)
    assert match(view(), ticket_ru) is None
    toggle_translation(ticket)
    visible(ticket_ru)
    toggle_translation(greeting, show=False)
    assert match(view(), greeting_ru) is None
    visible(ticket_ru)

def launch():
    assert b"Status: ok" in shell("am", "start", "-W", "-n", PKG + "/.MainActivity")
    try:
        visible("Magyarul tanulok", timeout=40)
    except AssertionError:
        nodes = view()
        if not any("Pixel Launcher" in n.get("text", "") and "responding" in n.get("text", "") for n in nodes):
            raise
        close = match(nodes, "Close app")
        if close is None:
            raise
        hit(close)
        shell("am", "start", "-W", "-n", PKG + "/.MainActivity")
        visible("Magyarul tanulok", timeout=40)
        log("Recovered emulator launcher ANR before app test")
    # The window title can appear before the onboarding or home body.
    # Wait for one of those actual screens, also after launcher recovery.
    deadline = time.monotonic() + 35
    while time.monotonic() < deadline:
        try:
            nodes = view()
        except (ET.ParseError, RuntimeError, sp.SubprocessError):
            time.sleep(.4)
            continue
        intro = match(nodes, "Первое упражнение · Első feladat")
        if intro is not None:
            tap("Начать с Анной")
            visible("Не удалось открыть урок с Анной", timeout=55)
            tap("Первое приветствие без интернета", scroll=True)
            visible("Jó napot kívánok!")
            tap("Добрый день!", scroll=True)
            visible("✓ Верно! Jó napot kívánok! — Добрый день!")
            tap("Продолжить · Tovább")
            tap("A1 · Начинаю с нуля")
            visible("Мой уровень · A1")
            log("PASS Android Anna offers a first greeting offline and preserves local level selection")
            return
        if any(match(nodes, text) is not None for text in (
            "Magyar nyelv · Венгерский язык A1–B2",
            "Тренировка навыков · Készségfejlesztés",
            "Мои материалы · Saját eszközeim",
        )):
            return
        time.sleep(.4)
    raise AssertionError("Neither the onboarding exercise nor the native home was ready.")


def counted_study_ms():
    data = shell("run-as", PKG, "cat", "shared_prefs/tanmuhely.xml").strip()
    if not data.startswith(b"<"):
        return 0  # Preferences file is created by the first foreground checkpoint.
    return sum(int(node.get("value", "0")) for node in ET.fromstring(data)
               if node.tag == "long" and node.get("name", "").startswith("study-ms-"))

def check_offline_timer():
    # The checkpoint is written every 15 seconds while this offline screen is in front.
    deadline = time.monotonic() + 23
    total = 0
    while time.monotonic() < deadline:
        try:
            total = counted_study_ms()
        except (sp.CalledProcessError, ET.ParseError):
            total = 0
        if total >= 14000:
            break
        time.sleep(1)
    assert total >= 14000, f"Offline time not counted: {total} ms"
    shell("input", "keyevent", "3")
    time.sleep(2)
    paused = counted_study_ms()
    time.sleep(3)
    assert counted_study_ms() == paused, "Background time was counted"
    shell("am", "start", "-W", "--activity-reorder-to-front", "-n", PKG + "/.MainActivity")
    visible("Jó napot kívánok!")
    log("PASS offline study time is counted and does not advance in the background")

def walk_through_offline():
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Без интернета · Offline leckék", scroll=True)
    titles = ["Знакомство · Bemutatkozás", "В пекарне · A pékségben", "Как пройти? · Útbaigazítás"]
    for title in titles:
        visible(title)
    tap(titles[0])
    visible("Jó napot kívánok!")
    tap("■ Остановить · Leállítás", scroll=True)
    shell("input", "swipe", "420", "650", "420", "1500", "300")
    check_offline_timer()
    assert match(view(), "Добрый день!") is None
    tap("Показать перевод")
    visible("Добрый день!")
    tap("Скрыть перевод")
    assert match(view(), "Добрый день!") is None
    tap("☆ В мой словарь · Saját szótárba", scroll=True)
    tap("Дальше · Következő →", scroll=True)
    visible("2 / 8")
    bridge = "Говорить на эту тему · Beszédgyakorlás ehhez a témához"
    tap(bridge, scroll=True)
    visible("Представьтесь собеседнику.")
    assert match(view(), "A nevem Anna.") is None
    shell("input", "keyevent", "4")
    visible("2 / 8")
    tap(bridge, scroll=True)
    tap("← К предложению · Vissza a mondathoz", scroll=True)
    visible("2 / 8")
    visible("A nevem Anna.")
    log("PASS offline reading links to the matching speaking practice and returns to the exact sentence by button or Android Back")
    tap("← К темам · Témák", scroll=True)
    tap(titles[0])
    tap("Продолжить")
    visible("2 / 8")
    for i in range(3, 9):
        tap("Дальше · Következő →", scroll=True)
        visible(f"{i} / 8")
    tap("Вопросы (2) · Gyakorlás →", scroll=True)
    visible("Melyik mondattal mutatkozol be?")
    initial = view()
    assert match(initial, "Как представиться?") is None
    assert match(initial, "Показать перевод: A nevem Anna.", key="content-desc") is None
    assert match(initial, "Меня зовут Анна.") is None
    toggle_translation("Melyik mondattal mutatkozol be?")
    visible("Как представиться?")
    assert match(view(), "Меня зовут Анна.") is None
    tap("Viszontlátásra!", scroll=True)
    toggle_translation("A nevem Anna.")
    visible("Меня зовут Анна.", scroll=True)
    assert match(view(), "До свидания!") is None
    visible("Правильный ответ: A nevem Anna.", scroll=True)
    toggle_translation("Az „A nevem…” után mondd a neved.")
    visible("После «A nevem…» назовите своё имя.", scroll=True)
    tap("Дальше · Következő →", scroll=True)
    tap("Megismételné, kérem?", scroll=True)
    tap("Результат · Eredmény", scroll=True)
    visible("Результат / Eredmény: 1 / 2")
    tap("Работа над ошибками · Hibajavítás", scroll=True)
    log("PASS A1 reading check: optional prompt, gated and independent answer translations, optional explanation, score unchanged")
    visible("Вопросов для повторения: 1")
    tap("Начать · Gyakorlás")
    visible("Melyik mondattal mutatkozol be?")
    assert match(view(), "Показать перевод: A nevem Anna.", key="content-desc") is None
    tap("A nevem Anna.", scroll=True)
    toggle_translation("A nevem Anna.")
    visible("Меня зовут Анна.", scroll=True)
    tap("Дальше · Tovább", scroll=True)
    visible("Верно: 1 / 1")
    visible("Осталось вопросов: 0")
    log("PASS missed-question review clears corrected question")
    tap("← К ошибкам · Hibák")
    tap("← Главная", scroll=True)
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Без интернета · Offline leckék", scroll=True)
    tap("Знакомство · Bemutatkozás · 1/2")
    for i in range(2, 9):
        tap("Дальше · Következő →", scroll=True)
        visible(f"{i} / 8")
    tap("Вопросы (2) · Gyakorlás →", scroll=True)
    tap("A nevem Anna.")
    tap("Дальше · Következő →", scroll=True)
    tap("Megismételné, kérem?", scroll=True)
    tap("Результат · Eredmény", scroll=True)
    visible("Результат / Eredmény: 2 / 2")
    visible("Лучший результат · Legjobb eredmény: 2 / 2")
    log("PASS offline: first topic, HU-first Russian toggle, resume at sentence 2, eight pages, 1/2 wrong-answer check, retry 2/2")

def write_and_check_note():
    tap("← К темам · Témák", scroll=True)
    tap("← Главная", scroll=True)
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Аудирование · Hallásértés", scroll=True)
    visible("Аудирование · Hallásértés")
    tap("Знакомство · Bemutatkozás")
    visible("Сначала прослушайте фразу до конца. · Előbb hallgasd végig a mondatot.")
    visible("1 / 3")
    choices = [n for n in view() if n.get("class") == "android.widget.Button"
               and n.get("enabled") == "false" and n.get("text")]
    assert len(choices) == 3, "All three answer buttons must be disabled before listening"
    hit(choices[0])
    assert match(view(), "Дальше · Tovább") is None
    tap("Читать без оценки · Olvasás pontozás nélkül", scroll=True)
    visible("Jó napot kívánok!")
    assert match(view(), "Добрый день!") is None
    tap("Показать перевод")
    visible("Добрый день!")
    tap("← К аудированию · Vissza a hallásértéshez", scroll=True)
    visible("Знакомство · Bemutatkozás")
    assert not any(n.get("text", "").startswith("Знакомство · Bemutatkozás · ") for n in view())
    tap("На вокзале · A vasútállomáson", scroll=True)
    visible("Сначала прослушайте фразу до конца. · Előbb hallgasd végig a mondatot.")
    tap("Читать без оценки · Olvasás pontozás nélkül", scroll=True)
    check_split_ticket_line()
    shell("input", "keyevent", "4")
    visible("Аудирование · Hallásértés")
    assert not any(n.get("text", "").startswith("На вокзале · A vasútállomáson · ") for n in view())
    tap("← Главная", scroll=True)
    log("PASS split ticket translations in the unscored listening fallback")

    log("PASS listening answers locked without playback; unscored same-topic reader keeps translations optional")
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Составление предложений · Mondatalkotás", scroll=True)
    visible("Составление предложений · Mondatalkotás")
    tap("Знакомство · Bemutatkozás")
    pairs = {
        "Добрый день!": "Jó napot kívánok!",
        "Меня зовут Анна.": "A nevem Anna.",
        "Приятно познакомиться.": "Örülök, hogy megismerhetem.",
        "Извините, я не понимаю.": "Elnézést, nem értem.",
    }
    def current_prompt():
        nodes = view()
        ru = next((ru for ru in pairs if match(nodes, ru) is not None), None)
        assert ru is not None, [n.get("text") for n in nodes]
        assert match(nodes, pairs[ru]) is None
        return ru, pairs[ru]

    visible("1 / 3")
    ru, hu = current_prompt()
    tap("Проверить · Ellenőrzés", scroll=True)
    visible("Сначала составьте предложение.")
    assert match(view(), "Образец из урока · Minta a leckéből") is None
    tap(hu.split()[0])
    tap("Проверить · Ellenőrzés")
    visible("Ваша фраза отличается от образца. Она тоже может быть правильной.")
    visible(hu)
    assert match(view(), ru) is None
    toggle_translation(hu)
    visible(ru)
    tap("Дальше · Tovább", scroll=True)
    visible("2 / 3")
    _, hu = current_prompt()
    for word in hu.split():
        tap(word)
    tap("Проверить · Ellenőrzés", scroll=True)
    visible("✓ Совпадает с образцом!")
    tap("Дальше · Tovább", scroll=True)
    visible("3 / 3")
    _, hu = current_prompt()
    tap(hu.split()[0])
    tap("Проверить · Ellenőrzés", scroll=True)
    tap("Дальше · Tovább", scroll=True)
    visible("Совпадения с образцом · Egyezés a mintával: 1 / 3")
    tap("← К темам · Témák", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS sentence practice: blank keeps model hidden; different wording receives neutral feedback and optional Russian; exact model counts once")
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Разговорная практика · Beszédgyakorlás", scroll=True)
    tap("Знакомство · Bemutatkozás")
    visible("Представьтесь собеседнику.")
    assert match(view(), "A nevem Anna.") is None
    tap("Показать образец · Mintamondat", scroll=True)
    visible("Jó napot kívánok!")
    visible("A nevem Anna.")
    assert match(view(), "Добрый день!") is None
    assert match(view(), "Меня зовут Анна.") is None
    toggle_translation("A nevem Anna.")
    visible("Меня зовут Анна.")
    assert match(view(), "Добрый день!") is None
    toggle_translation("A nevem Anna.", show=False)
    assert match(view(), "Меня зовут Анна.") is None
    tap("Да, самостоятельно · Önállóan ment", scroll=True)
    visible("2 / 3")
    tap("Закончить · Befejezés", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS speaking: model gated, independent optional translations, and self-assessment navigation")
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Разговорная практика · Beszédgyakorlás", scroll=True)
    tap("Диалоги по ролям · Szerepjáték", scroll=True)
    visible("A1–A2 · Начальный уровень")
    tap("Időpontfoglalás · Запись на приём")
    visible("Jó napot kívánok!")
    visible("Miben segíthetek?")
    initial = view()
    assert match(initial, "Добрый день!") is None
    assert match(initial, "Чем могу помочь?") is None
    assert match(initial, "Szeretnék időpontot kérni.") is None
    toggle_translation("Miben segíthetek?")
    visible("Чем могу помочь?")
    assert match(view(), "Добрый день!") is None
    tap("Показать образец · Mintamondat", scroll=True)
    visible("Szeretnék időpontot kérni.", scroll=True)
    assert match(view(), "Я хотел бы записаться на приём.") is None
    toggle_translation("Szeretnék időpontot kérni.")
    visible("Я хотел бы записаться на приём.", scroll=True)
    tap("Да, самостоятельно · Önállóan ment", scroll=True)
    visible("2 / 4")
    visible("Melyik nap lenne jó önnek?")
    tap("Закончить · Befejezés", scroll=True)
    tap("← Beszédgyakorlás", scroll=True)
    tap("← Главная", scroll=True)
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Разговорная практика · Beszédgyakorlás", scroll=True)
    tap("Диалоги по ролям · Szerepjáték", scroll=True)
    tap("B2 · Panaszkezelés · Урегулирование претензии", scroll=True)
    visible("Miben tudok segíteni a megrendelésével kapcsolatban?")
    tap("Закончить · Befejezés", scroll=True)
    tap("← Beszédgyakorlás", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS roleplay: HU-first partner and model, independent Russian disclosures, next turn, and B2 regression")
    tap("Мои результаты · Fejlődési napló", scroll=True)
    visible("Мои результаты · Fejlődési napló")
    visible("Тем с результатом: 1 / 8 · без ошибок: 1", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS progress journal reflects completed offline topic")
    tap("Что учить сегодня? · Mai ajánlás", scroll=True)
    visible("Карточек к повторению: 1. Начните с самых давно ожидающих.", scroll=True)
    tap("← Главная", scroll=True)
    tap("Мои материалы · Saját eszközeim", scroll=True)
    tap("Мой словарь · Saját szótár", scroll=True)
    visible("Jó napot kívánok! — Добрый день!", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS offline sentence saved to vocabulary and lesson resumed")
    tap("Мои материалы · Saját eszközeim", scroll=True)
    tap("Jegyzeteim · Мои заметки", scroll=True)
    entry = next(n for n in view() if n.get("class") == "android.widget.EditText")
    hit(entry)
    shell("input", "text", "OfflineQA20261207")
    visible("OfflineQA20261207", timeout=30)
    # apply() writes asynchronously. Verify the actual stored note before an abrupt force-stop.
    deadline = time.monotonic() + 15
    while time.monotonic() < deadline:
        saved = shell("run-as", PKG, "cat", "shared_prefs/tanmuhely.xml")
        if b"OfflineQA20261207" in saved:
            break
        time.sleep(.5)
    else:
        raise AssertionError("Full note was not persisted before process stop")
    shell("am", "force-stop", PKG)
    launch()
    tap("Мои материалы · Saját eszközeim", scroll=True)
    tap("Jegyzeteim · Мои заметки", scroll=True)
    visible("OfflineQA20261207")
    log("PASS local note persists through process restart")

def check_shared_catalog():
    catalog = "Онлайн-каталог · Közös tananyagútvonalak"
    tap("Magyar nyelv · Венгерский язык A1–B2", scroll=True)
    visible("Szintfelmérő · Определение уровня")
    tap(catalog, scroll=True)
    # This title is only used for the canonical catalog path, not lesson errors.
    visible("Онлайн-каталог недоступен · A közös katalógus nem érhető el", timeout=55)
    tap("Главная · Kezdőlap", scroll=True)
    tap("Kulturális ismeretek · Культура Венгрии", scroll=True)
    visible("Итоговый тест · Próbavizsga", scroll=True)
    visible(catalog, scroll=True)
    tap("← Главная", scroll=True)
    log("PASS both native menus expose the shared online catalog; offline fallback identifies its route")

def check_lost_connection():
    tap("← Главная", scroll=True)
    tap("Magyar nyelv · Венгерский язык A1–B2")
    tap("A1 · Начальный")
    visible("Урок не загрузился · A lecke nem töltődött be", timeout=70)
    tap("Без интернета · Offline leckék")
    visible("В пекарне · A pékségben")
    tap("В пекарне · A pékségben")
    visible("Jó reggelt kívánok!")
    log("PASS unavailable online lesson leads to offline topics and keeps retry")

try:
    result = adb("install", "-r", APK, timeout=75).decode()
    assert "Success" in result, result
    for name in ("window_animation_scale", "transition_animation_scale", "animator_duration_scale"):
        shell("settings", "put", "global", name, "0")
    shell("wm", "size", "900x1800")
    shell("wm", "density", "240")
    shell("input", "keyevent", "82")
    shell("svc", "wifi", "disable")
    shell("svc", "data", "disable")
    shell("cmd", "connectivity", "airplane-mode", "enable")
    assert shell("cmd", "connectivity", "airplane-mode").decode().strip() == "enabled"
    launch()
    log("PASS installed and launched Android API " + shell("getprop", "ro.build.version.sdk").decode().strip())
    check_shared_catalog()
    visible("Тренировка навыков · Készségfejlesztés", scroll=True)
    shell("input", "swipe", "420", "650", "420", "1500", "300")
    tap("Помощь и настройки · Súgó és beállítások", scroll=True)
    tap("Размер текста · Betűméret", scroll=True)
    tap("Очень крупный · Extra nagy (130%)", scroll=True)
    visible("Текущий размер: 130%")
    shell("am", "force-stop", PKG)
    launch()
    tap("Помощь и настройки · Súgó és beállítások", scroll=True)
    tap("Размер текста · Betűméret", scroll=True)
    visible("Текущий размер: 130%")
    tap("Обычный · Normál (100%)", scroll=True)
    visible("Текущий размер: 100%")
    tap("← Настройки · Beállítások", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS font size choice persists after process restart")
    tap("Помощь и настройки · Súgó és beállítások", scroll=True)
    tap("Оформление · Megjelenés", scroll=True)
    tap("Тёмная · Sötét")
    visible("Тема: тёмная")
    shell("am", "force-stop", PKG)
    launch()
    tap("Помощь и настройки · Súgó és beállítások", scroll=True)
    tap("Оформление · Megjelenés", scroll=True)
    visible("Тема: тёмная")
    tap("Светлая · Világos")
    visible("Тема: светлая")
    tap("← Настройки · Beállítások", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS native appearance choice persists across restart")
    tap("Тренировка навыков · Készségfejlesztés", scroll=True)
    tap("Без интернета · Offline leckék", scroll=True)
    tap("Читать без отвлечений · Olvasómód")
    tap("Знакомство · Bemutatkozás")
    visible("Jó napot kívánok!")
    visible("A nevem Anna.", scroll=True)
    shell("input", "keyevent", "4")
    tap("На вокзале · A vasútállomáson", scroll=True)
    check_split_ticket_line()
    shell("input", "keyevent", "4")
    shell("input", "keyevent", "4")
    tap("На вокзале · A vasútállomáson", scroll=True)
    check_split_ticket_line()
    tap("Дальше · Következő →", scroll=True)
    visible("2 / 8")
    shell("input", "keyevent", "4")
    tap("На вокзале · A vasútállomáson", scroll=True)
    tap("Продолжить")
    visible("2 / 8")
    shell("input", "keyevent", "4")
    tap("← Главная", scroll=True)
    log("PASS whole-topic and stepped reading: separate ticket translations and unchanged 2/8 resume")
    tap("Мои материалы · Saját eszközeim", scroll=True)
    tap("Моя практика · Napi cél", scroll=True)
    tap("Изменить недельную цель · Heti cél módosítása", scroll=True)
    tap("90 мин.")
    visible("Текущая цель: 90 мин.")
    shell("am", "force-stop", PKG)
    launch()
    tap("Мои материалы · Saját eszközeim", scroll=True)
    tap("Моя практика · Napi cél", scroll=True)
    tap("Изменить недельную цель · Heti cél módosítása", scroll=True)
    visible("Текущая цель: 90 мин.")
    tap("← Моя практика · Napi cél", scroll=True)
    tap("← Главная", scroll=True)
    log("PASS weekly goal persists after restart")
    walk_through_offline()
    write_and_check_note()
    check_lost_connection()
    shell("cmd", "connectivity", "airplane-mode", "disable")
    shell("svc", "wifi", "enable")
    shell("svc", "data", "enable")
    def native_home():
        node = match(view(), "Главная", key="content-desc")
        assert node is not None, "Native home toolbar not found"
        hit(node)
        visible("Magyar nyelv · Венгерский язык A1–B2")
    def native_open():
        native_home()
        tap("Magyar nyelv · Венгерский язык A1–B2", scroll=True)
        tap("Онлайн-каталог · Közös tananyagútvonalak", scroll=True)
    def read_last():
        data = shell("run-as", PKG, "cat", "shared_prefs/tanmuhely.xml")
        return next((node.text or "" for node in ET.fromstring(data)
                     if node.tag == "string" and node.get("name") == "last"), "")
    def native_anna():
        native_home()
        tap("Начать с Анной", scroll=True)
    smoke_online(adb, shell, PKG, log, native_open, native_home,
                 lambda: tap("Продолжить обучение · Folytatás", scroll=True),
                 read_last, counted_study_ms, native_anna)
    (ROOT / "success").write_text("PASS\n")
finally:
    for name, command in (("screen.png", ("exec-out", "screencap", "-p")), ("logcat.txt", ("logcat","-d","-t","450"))):
        try:
            (ROOT / name).write_bytes(adb(*command))
        except sp.SubprocessError:
            pass
