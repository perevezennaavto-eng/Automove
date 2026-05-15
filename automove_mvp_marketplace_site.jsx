export default function AutoMoveMVP() {
  const orders = [
    {
      id: 1,
      from: 'Київ',
      to: 'Львів',
      car: 'BMW X5',
      price: '8000 грн',
      status: '🟢 Вільна',
    },
    {
      id: 2,
      from: 'Одеса',
      to: 'Дніпро',
      car: 'Audi A6',
      price: '9500 грн',
      status: '🟡 В процесі',
    },
    {
      id: 3,
      from: 'Харків',
      to: 'Київ',
      car: 'Tesla Model 3',
      price: '12000 грн',
      status: '🟢 Вільна',
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 bg-zinc-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-yellow-400">AutoMove</h1>
            <p className="text-sm text-zinc-400">Біржа перевезення автомобілів</p>
          </div>

          <div className="flex gap-3">
            <button className="bg-yellow-400 text-black px-5 py-2 rounded-2xl font-semibold hover:scale-105 transition">
              Створити заявку
            </button>

            <button className="border border-zinc-700 px-5 py-2 rounded-2xl hover:bg-zinc-800 transition">
              Для перевізників
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block bg-yellow-400/10 text-yellow-400 px-4 py-2 rounded-full mb-6 text-sm">
            🚚 Новий сервіс для перевезення авто
          </div>

          <h2 className="text-5xl font-bold leading-tight mb-6">
            Знайдіть перевізника авто за кілька хвилин
          </h2>

          <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
            Клієнти створюють заявки, а перевізники пропонують свої послуги.
            Простий, швидкий і зручний сервіс для перевезення автомобілів по Україні.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="bg-yellow-400 text-black px-7 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition">
              Створити заявку
            </button>

            <button className="border border-zinc-700 px-7 py-4 rounded-2xl hover:bg-zinc-900 transition">
              Стати перевізником
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-10">
            <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
              <div className="text-3xl font-bold text-yellow-400">250+</div>
              <div className="text-zinc-400 text-sm mt-2">Перевезень</div>
            </div>

            <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
              <div className="text-3xl font-bold text-yellow-400">80+</div>
              <div className="text-zinc-400 text-sm mt-2">Перевізників</div>
            </div>

            <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-800">
              <div className="text-3xl font-bold text-yellow-400">24/7</div>
              <div className="text-zinc-400 text-sm mt-2">Підтримка</div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6">Створити заявку</h3>

          <div className="space-y-4">
            <input
              placeholder="Звідки забрати авто"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              placeholder="Куди доставити"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              placeholder="Марка автомобіля"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <input
              placeholder="Телефон"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <textarea
              placeholder="Коментар"
              rows={4}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 outline-none focus:border-yellow-400"
            />

            <button className="w-full bg-yellow-400 text-black font-bold py-4 rounded-2xl hover:scale-[1.02] transition">
              Опублікувати заявку
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h3 className="text-4xl font-bold">Нові заявки</h3>
            <p className="text-zinc-400 mt-2">Перевізники можуть одразу пропонувати свої послуги</p>
          </div>

          <button className="border border-zinc-700 px-5 py-3 rounded-2xl hover:bg-zinc-900 transition">
            Усі заявки
          </button>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-yellow-400/50 transition"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="text-sm text-zinc-500">Заявка #{order.id}</div>
                <div className="text-sm">{order.status}</div>
              </div>

              <div className="text-2xl font-bold mb-3">
                🚚 {order.from} → {order.to}
              </div>

              <div className="text-zinc-400 mb-2">🚗 {order.car}</div>

              <div className="text-yellow-400 text-2xl font-bold mb-6">
                💰 {order.price}
              </div>

              <div className="flex gap-3">
                <button className="flex-1 bg-yellow-400 text-black font-bold py-3 rounded-2xl hover:scale-105 transition">
                  Взяти заявку
                </button>

                <button className="px-4 border border-zinc-700 rounded-2xl hover:bg-zinc-800 transition">
                  Telegram
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-zinc-900 border-y border-zinc-800 py-20 mt-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h3 className="text-4xl font-bold mb-4">Як працює сервіс</h3>
            <p className="text-zinc-400 text-lg">
              Простий процес для клієнтів і перевізників
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
              <div className="text-5xl mb-5">1️⃣</div>
              <h4 className="text-2xl font-bold mb-4">Створіть заявку</h4>
              <p className="text-zinc-400 leading-relaxed">
                Вкажіть маршрут, авто та контактні дані.
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
              <div className="text-5xl mb-5">2️⃣</div>
              <h4 className="text-2xl font-bold mb-4">Отримайте пропозиції</h4>
              <p className="text-zinc-400 leading-relaxed">
                Перевізники надсилають свої ціни та умови.
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
              <div className="text-5xl mb-5">3️⃣</div>
              <h4 className="text-2xl font-bold mb-4">Оберіть перевізника</h4>
              <p className="text-zinc-400 leading-relaxed">
                Порівняйте ціни та домовтесь про доставку.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="max-w-7xl mx-auto px-6 py-12 text-center text-zinc-500">
        © 2026 AutoMove — Біржа перевезення автомобілів
      </footer>
    </div>
  );
}
