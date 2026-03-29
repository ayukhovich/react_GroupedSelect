"use client";

import { useState } from "react";
import { GroupedSelect, type Group } from "./components/GroupedSelect";

const demoData2: Group[] = [];
const demoData: Group[] = [
  {
    "groupName": "Заявления по договорам",
    "items": [
      {
        "id": 8,
        "name": "ЗАЯВЛЕНИЕ  ЮР лица  для закл договора"
      },
      {
        "id": 9,
        "name": "Заявление для внесения изменеий в договор"
      },
      {
        "id": 10,
        "name": "ЗАЯВЛЕНИЕ ЖСПК для закл договора"
      },
      {
        "id": 11,
        "name": "ЗАЯВЛЕНИЕ ИП для закл договора"
      },
      {
        "id": 12,
        "name": "Заявление на договор поручительства"
      },
      {
        "id": 13,
        "name": "ЗАЯВЛЕНИЕ расторжение договора"
      },
      {
        "id": 17,
        "name": "ЗАЯВЛЕНИЕ СНП на закл договора"
      },
      {
        "id": 14,
        "name": "ЗАЯВЛЕНИЕ СНП на закл договора с ип на физ лицо"
      },
      {
        "id": 15,
        "name": "ЗАЯВЛЕНИЕ СНП на закл договора с физ на ИП"
      },
      {
        "id": 16,
        "name": "ЗАЯВЛЕНИЕ СНП на закл договора юр лицо"
      },
      {
        "id": 18,
        "name": "ЗАЯВЛЕНИЯ СНП на закл договора смена собственника"
      }
    ]
  },
  {
    "groupName": "email_registry",
    "items": [
      {
        "id": 32,
        "name": "Письмо о регистрации"
      }
    ]
  },
  {
    "groupName": "Заявления по эксплуатации",
    "items": [
      {
        "id": 19,
        "name": "Заявление о включении системы теплопотребления"
      },
      {
        "id": 20,
        "name": "Заявление о выдаче технических условий на установку прибора учёта тэ"
      },
      {
        "id": 21,
        "name": "Заявление о выдаче технических условий на установку системы автоматического регулирования системы теплопотребления"
      },
      {
        "id": 22,
        "name": "Заявление о допуске узла учета"
      },
      {
        "id": 23,
        "name": "Заявление о заключении договора на платные услуги"
      },
      {
        "id": 24,
        "name": "Заявление о отключении системы теплопотребления"
      },
      {
        "id": 25,
        "name": "Заявление о проведении гидравлических ипытаний систем теплопотребления"
      },
      {
        "id": 26,
        "name": "Заявление о проверке теплосчётчика"
      },
      {
        "id": 27,
        "name": "Заявление о снятии пломб"
      }
    ]
  },
  {
    "groupName": "Акты",
    "items": [
      {
        "id": 6,
        "name": "Акт гидравлических испытаний"
      },
      {
        "id": 7,
        "name": "Акт промывки"
      },
      {
        "id": 1,
        "name": "Акт разграничения балансовой принадлежности"
      },
      {
        "id": 2,
        "name": "Дифтарифный акт"
      },
      {
        "id": 3,
        "name": "Приложение Е"
      },
      {
        "id": 4,
        "name": "Приложение Ж"
      },
      {
        "id": 5,
        "name": "Приложение К"
      }
    ]
  },
  {
    "groupName": "Прочие",
    "items": [
      {
        "id": 28,
        "name": "Письмо о предоставлении данных о  ТЭ"
      },
      {
        "id": 29,
        "name": "Письмо о предоставлении данных об ожидаемом потреблении ТЭ"
      },
      {
        "id": 30,
        "name": "Сведения по тарифной группе"
      },
      {
        "id": 31,
        "name": "Свободный текст"
      }
    ]
  },
  {
    "groupName": "email_password",
    "items": [
      {
        "id": 33,
        "name": "Письмо о восстановлении пароля"
      }
    ]
  }
];

export default function Home() {
  const [selection, setSelection] = useState<{ type: "item" | "group"; id: number | string; name: string } | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Grouped Select Demo</h1>
        
        <div className="mb-6">
          <GroupedSelect
            groups={demoData}
            onChange={setSelection}
            placeholder="Выберите тип"
          />
        </div>

        {selection && (
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-600 mb-1">You selected:</p>
            <p className="text-lg font-semibold text-gray-900">
              {selection.name}
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({selection.type})
              </span>
            </p>
            <p className="text-xs text-gray-400 mt-1">ID: {String(selection.id)}</p>
          </div>
        )}
      </div>
    </div>
  );
}