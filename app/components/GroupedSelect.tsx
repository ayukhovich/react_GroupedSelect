"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./GroupedSelect.module.css";

export interface GroupItem {
  id: number;
  name: string;
}

export interface Group {
  groupName: string;
  items: GroupItem[];
}

interface GroupedSelectProps {
  groups: Group[];
  onChange?: (selection: { type: "item" | "group"; id: number | string; name: string } | null) => void;
  placeholder?: string;
}

export function GroupedSelect({
  groups,
  onChange,
  placeholder = "Select...",
}: GroupedSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<{ type: "item" | "group"; id: number | string; name: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (type: "item" | "group", id: number | string, name: string) => {
    const selection = { type, id, name };
    setSelected(selection);
    onChange?.(selection);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <but
        onClick={() => setIsOpen(!isOpen)}
        className={styles.button}
      >
        <span className={`${styles.value} ${selected ? styles.valueSelected : styles.valuePlaceholder}`}>
          {selected ? selected.name : placeholder}
        </span>
        <span className={styles.arrow}>▼</span>
      </but>

      {isOpen && (
        <div className={styles.dropdown}>
          {groups.map((group) => (
            <div key={group.groupName}>
              <button
                type="button"
                onClick={() => handleSelect("group", group.groupName, group.groupName)}
                className={styles.groupHeader}
              >
                {group.groupName}
                <span className={styles.groupLabel}>(group)</span>
              </button>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect("item", item.id, item.name)}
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