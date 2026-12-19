// ============================================================
// Модуль todo — капстоун курса Jest.
// createTask уже реализован как ОБРАЗЕЦ. Остальные функции
// реализованы ниже.
// ============================================================

// ГОТОВО (образец). Возвращает новую активную задачу.
// Бросает ошибку "Название задачи обязательно" на пустом названии.
export function createTask(title) {
  if (!title) {
    throw new Error("Название задачи обязательно");
  }
  return { title, done: false };
}

// Возвращает КОПИЮ задачи с инвертированным done (исходная не меняется).
export function toggleTask(task) {
  return { ...task, done: !task.done };
}

// Возвращает НОВЫЙ массив с добавленной задачей.
export function addTask(tasks, title) {
  return [...tasks, createTask(title)];
}

// Возвращает НОВЫЙ массив без задачи с этим названием.
export function removeTask(tasks, title) {
  return tasks.filter((task) => task.title !== title);
}

// Возвращает задачу с этим названием или undefined.
export function findTask(tasks, title) {
  return tasks.find((task) => task.title === title);
}

// Возвращает число невыполненных задач.
export function countActive(tasks) {
  return tasks.filter((task) => !task.done).length;
}

// Возвращает объект { total, active, done, titles }.
export function summarizeTasks(tasks) {
  const active = countActive(tasks);
  return {
    total: tasks.length,
    active,
    done: tasks.length - active,
    titles: tasks.map((task) => task.title),
  };
}

// Асинхронно берёт названия из api.fetchTitles() и возвращает массив задач.
// Ошибка сети пробрасывается наружу.
export async function loadTasks(api) {
  const titles = await api.fetchTitles();
  return titles.map((title) => createTask(title));
}

// Планирует storage.save(tasks) через delay мс (по умолчанию 1000).
// Возвращает id таймера.
export function scheduleAutosave(storage, tasks, delay = 1000) {
  return setTimeout(() => storage.save(tasks), delay);
}

// ---------- Бонусные функции ----------

// Возвращает НОВЫЙ массив только из невыполненных задач.
export function filterActive(tasks) {
  return tasks.filter((task) => !task.done);
}

// Возвращает НОВЫЙ массив, где у задачи oldTitle новое название.
// На пустом новом названии бросает ошибку.
export function renameTask(tasks, oldTitle, newTitle) {
  if (!newTitle) {
    throw new Error("Название задачи обязательно");
  }
  return tasks.map((task) =>
    task.title === oldTitle ? { ...task, title: newTitle } : task
  );
}
