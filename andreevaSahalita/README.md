Андреева Сахалита

ФИО: Андреева Сахалита
Группа: ИВТ-23-2
Контакт: 89841134608

Лаба 2
- WelcomeScreen
- Bottom Tabs (3 вкладки: Welcome, Counter, About)
- CounterScreen на useState
- SPECS/lab-usestate.md

Лаба 3
- NameScreen (Controlled TextInput)
- TimerScreen (useEffect)
- SPECS/lab-textinput.md
- SPECS/lab-useeffect.md

Лаба 4
- POST поста (`createPost` в `api.ts`)
- `CreatePostScreen`: два поля (title, content) → публикация
- Поля controlled (`value` + `onChangeText`), пустые не уходят
- Кнопка неактивна во время `sending`, текст «Отправка…»
- Успех → поля очищаются, Alert «Готово», пост виден в списке
- Ошибка → Alert с текстом ошибки
- Список обновляется через `useFocusEffect` / pull-to-refresh
- `SPECS/lab-create-post.md`
- Чем пользовался (ИИ / сам): сам + ИИ для подсказок