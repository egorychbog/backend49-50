// routes/menu.tsx
// Страница меню с загрузкой данных из API, фильтрацией по категориям

import { useState, useEffect } from "react";
import MenuCard from "~/components/MenuCard";
import { useCart } from "~/hooks/useCart";
import type { MenuItem } from "~/types";
import apiClient from "~/services/apiClient";

// Мета-теги для страницы меню
export function meta() {
    return [{ title: "Меню — Кофе и Выпечка" }];
}

export default function MenuPage() {
    // Список категорий для фильтрации (под кофейную тему)
    const categories = ["Все", "Кофе", "Чай и другое", "Выпечка", "Десерты"];
    
    // Состояния
    const [activeCategory, setActiveCategory] = useState("Все");           // Активная категория
    const [menuData, setMenuData] = useState<MenuItem[]>([]);              // Данные меню из API
    const [isLoading, setIsLoading] = useState(true);                      // Статус загрузки
    const [error, setError] = useState<string | null>(null);               // Ошибка при загрузке

    // Получаем функции из контекста корзины
    const { addItem, totalCount } = useCart();

    // Загрузка меню с бэкенда при монтировании компонента
    useEffect(() => {
        apiClient.get<MenuItem[]>("/menu")
            .then((response) => {
                setMenuData(response.data); // Сохраняем полученные данные
            })
            .catch((err) => {
                // Обрабатываем ошибку: берём сообщение из ответа сервера или стандартное
                setError(err?.response?.data?.message || "Не удалось загрузить меню");
            })
            .finally(() => {
                setIsLoading(false); // Выключаем индикатор загрузки
            });
    }, []); // Пустой массив зависимостей — запрос выполняется один раз

    // Фильтрация блюд по выбранной категории
    const filteredMenu = activeCategory === "Все"
        ? menuData
        : menuData.filter(item => item.category === activeCategory);

    // Функция-обёртка для добавления в корзину
    const addToCart = (item: MenuItem) => {
        addItem(item);
    };

    // Индикатор загрузки
    if (isLoading) {
        return <div className="text-center py-20 text-xl font-medium text-coffee-dark/70">Загрузка меню...</div>;
    }

    // Сообщение об ошибке
    if (error) {
        return <div className="text-center py-20 text-xl font-medium text-red-500">Ошибка: {error}</div>;
    }
}

    return (
        <div>
        <div className="container mx-auto px-6 py-8">
            {/* Заголовок и счётчик товаров в корзине */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-coffee-dark">Наше меню</h1>
                <span className="bg-coffee-cream text-coffee-brown px-4 py-2 rounded-full font-semibold">
                     {totalCount} {totalCount === 1 ? "товар" : totalCount < 5 ? "товара" : "товаров"}
                </span>
            </div>

            {/* Кнопки фильтрации по категориям */}
            <div className="flex gap-3 mb-8 flex-wrap">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-2 rounded-full border transition-colors ${
                            activeCategory === cat
                                ? "bg-coffee-brown text-white border-coffee-brown"
                                : "bg-coffee-light text-coffee-dark border-coffee-cinnamon hover:bg-coffee-cream"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Сетка карточек товаров */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMenu.map(item => (
                    <MenuCard key={item.id} item={item} onAddToCart={addToCart} />
                ))}
            </div>
        </div>
        );
    
