// services/apiClient.ts
// Настройка HTTP-клиента для работы с API
// Используется axios для отправки запросов на бэкенд

import axios from "axios";
import { API_URL } from "~/config"; // Импортируем базовый URL из конфига

// Создаём экземпляр axios с базовыми настройками
export const apiClient = axios.create({
    baseURL: API_URL,           // Базовый URL для всех запросов (из .env или config)
    headers: {
        "Content-Type": "application/json", // Все запросы отправляем в JSON-формате
    },
});

// Перехватчик ответов (interceptor) для глобальной обработки ошибок
apiClient.interceptors.response.use(
    (response) => response,     // Если ответ успешный — просто возвращаем его
    (error) => {
        // Логируем ошибку в консоль
        // Если есть data от сервера — выводим её, иначе выводим текст ошибки
        console.error("API Error:", error.response?.data || error.message);
        return Promise.reject(error); // Пробрасываем ошибку дальше
    }
);

export default apiClient;