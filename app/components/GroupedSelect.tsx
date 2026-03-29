"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./GroupedSelect.module.css";

// Элемент группы (один пункт в выпадающем списке)
export interface GroupItem {
  id: number;      // Уникальный идентификатор элемента
  name: string;    // Отображаемое имя элемента
}

// Группа элементов
export interface Group {
  groupName: string;    // Название группы
  items: GroupItem[];   // Список элементов в группе
}

// Свойства компонента
interface GroupedSelectProps {
  groups: Group[];                    // Список групп с элементами
  onChange?: (ids: number[]) => void;  // Колбэк: возвращает массив id выбранных элементов
  placeholder?: string;               // Текст плейсхолдера
}

// Основной компонент
export function GroupedSelect({
  groups,
  onChange,
  placeholder = "Select...",
}: GroupedSelectProps) {
  // Состояние: открыт/закрыт выпадающий список
  const [isOpen, setIsOpen] = useState(false);
  // Состояние: массив выбранных id элементов
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  // Ссылка на контейнер для обработки клика вне компонента
  const containerRef = useRef<HTMLDivElement>(null);

  // Закрытие списка при клике вне компонента
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Обработка выбора одного элемента
  const handleSelectItem = (id: number) => {
    const ids = [id];                 // Возвращаем массив из одного id
    setSelectedIds(ids);
    onChange?.(ids);                   // Вызываем колбэк с массивом id
    setIsOpen(false);
  };

  // Обработка выбора всей группы
  const handleSelectGroup = (group: Group) => {
    const ids = group.items.map((item) => item.id); // Возвращаем массив id всех элементов группы
    setSelectedIds(ids);
    onChange?.(ids);                                        // Вызываем колбэк с массивом id
    setIsOpen(false);
  };

  // Формирование текста для отображения в кнопке
  const selectedName = selectedIds.length === 0
    ? null
    : selectedIds.length === 1
      ? groups.flatMap((g) => g.items).find((item) => item.id === selectedIds[0])?.name ?? null
      : `${selectedIds.length} items selected`;

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Кнопка для открытия/закрытия списка */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={styles.button}
      >
        <span className={`${styles.value} ${selectedIds.length > 0 ? styles.valueSelected : styles.valuePlaceholder}`}>
          {selectedName ?? placeholder}
        </span>
        <span className={styles.arrow}>▼</span>
      </button>

      {/* Выпадающий список с группами и элементами */}
      {isOpen && (
        <div className={styles.dropdown}>
          {groups.map((group) => (
            <div key={group.groupName}>
              {/* Заголовок группы (при клике выбираются все элементы группы) */}
              <button
                type="button"
                onClick={() => handleSelectGroup(group)}
                className={styles.groupHeader}
              >
                {group.groupName}
                <span className={styles.groupLabel}>(group)</span>
              </button>
              {/* Список элементов группы */}
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item.id)}
                  className={styles.item}
                >
                  {item.name}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
