"use client";

// Импорт хука состояния из React
import { useState } from "react";
// Импорт компонента GroupedSelect и типа Group
import { GroupedSelect, type Group } from "./components/GroupedSelect";

// Тестовые данные: список групп с элементами
const demoData: Group[] = [
  {
    "groupName": "Заявления по договорам",
    "items": [
      { "id": 8, "name": "ЗАЯВЛЕНИЕ  ЮР лица  для закл договора" },
      { "id": 9, "name": "Заявление для внесения изменеий в договор" },
      { "id": 10, "name": "ЗАЯВЛЕНИЕ ЖСПК для закл договора" },
      { "id": 11, "name": "ЗАЯВЛЕНИЕ ИП для закл договора" },
      { "id": 12, "name": "Заявление на договор поручительства" },
      { "id": 13, "name": "ЗАЯВЛЕНИЕ расторжение договора" },
      { "id": 17, "name": "ЗАЯВЛЕНИЕ СНП на закл договора" },
      { "id": 14, "name": "ЗАЯВЛЕНИЕ СНП на закл договора с ип на физ лицо" },
      { "id": 15, "name": "ЗАЯВЛЕНИЕ СНП на закл договора с физ на ИП" },
      { "id": 16, "name": "ЗАЯВЛЕНИЕ СНП на закл договора юр лицо" },
      { "id": 18, "name": "ЗАЯВЛЕНИЯ СНП на закл договора смена собственника" }
    ]
  },
  {
    "groupName": "email_registry",
    "items": [
      { "id": 32, "name": "Письмо о регистрации" }
    ]
  },
  {
    "groupName": "Заявления по эксплуатации",
    "items": [
      { "id": 19, "name": "Заявление о включении системы теплопотребления" },
      { "id": 20, "name": "Заявление о выдаче технических условий на установку прибора учёта тэ" },
      { "id": 21, "name": "Заявление о выдаче технических условий на установку системы автоматического регулирования системы теплопотребления" },
      { "id": 22, "name": "Заявление о допуске узла учета" },
      { "id": 23, "name": "Заявление о заключении договора на платные услуги" },
      { "id": 24, "name": "Заявление о отключении системы теплопотребления" },
      { "id": 25, "name": "Заявление о проведении гидравлических ипытаний систем теплопотребления" },
      { "id": 26, "name": "Заявление о проверке теплосчётчика" },
      { "id": 27, "name": "Заявление о снятии пломб" }
    ]
  },
  {
    "groupName": "Акты",
    "items": [
      { "id": 6, "name": "Акт гидравлических испытаний" },
      { "id": 7, "name": "Акт промывки" },
      { "id": 1, "name": "Акт разграничения балансовой принадлежности" },
      { "id": 2, "name": "Дифтарифный акт" },
      { "id": 3, "name": "Приложение Е" },
      { "id": 4, "name": "Приложение Ж" },
      { "id": 5, "name": "Приложение К" }
    ]
  },
  {
    "groupName": "Прочие",
    "items": [
      { "id": 28, "name": "Письмо о предоставлении данных о  ТЭ" },
      { "id": 29, "name": "Письмо о предоставлении данных об ожидаемом потреблении ТЭ" },
      { "id": 30, "name": "Сведения по тарифной группе" },
      { "id": 31, "name": "Свободный текст" }
    ]
  },
  {
    "groupName": "email_password",
    "items": [
      { "id": 33, "name": "Письмо о восстановлении пароля" }
    ]
  }
];

// Главная страница приложения
export default function Home() {
  // Состояние: массив выбранных id элементов
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // Получение списка выбранных элементов по их id
  const getSelectedItems = () => {
    if (selectedIds.length === 0) return [];
    // Преобразуем все элементы всех групп в плоский массив и фильтруем по выбранным id
    return demoData.flatMap((g) => g.items).filter((item) => selectedIds.includes(item.id));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Grouped Select Demo</h1>
        
        <div className="mb-6">
          {/* Компонент GroupedSelect */}
          <GroupedSelect
            groups={demoData}
            onChange={setSelectedIds}
            placeholder="Выберите тип"
          />
        </div>

        {/* Блок с отображением выбранных элементов */}
        {selectedIds.length > 0 && (
          <div className="output p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600 mb-1">Selected IDs:</p>
            {/* Массив выбранных id */}
            <p className="text-lg font-semibold text-gray-900 mb-2">
              [{selectedIds.join(", ")}]
            </p>
            {/* Список выбранных элементов с названиями */}
            <ul className="space-y-1">
              {getSelectedItems().map((item) => (
                <li key={item.id} className="text-sm text-gray-700">
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
