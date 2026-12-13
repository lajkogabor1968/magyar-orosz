-- Extend the account review scope to the two new courses. Lesson content remains server-side.
begin;
alter table public.tm_study_review drop constraint tm_study_review_lesson_slug_check;
alter table public.tm_study_review add constraint tm_study_review_lesson_slug_check check (lesson_slug in (
 'a1-pekseg','a1-ruha','a1-ruhatar','a2-csomagpont','a2-idopontcsere','a2-szomszed','a2-elveszett',
 'a1-konyvtari-jegy','a2-szallitasi-cim'
));
commit;
