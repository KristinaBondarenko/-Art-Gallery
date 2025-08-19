
import React from 'react'
import { useSearchParams, Link } from 'react-router-dom'

export default function PaymentResult() {
  const [params] = useSearchParams()
  const status = params.get('status')
  const success = status === 'success'
  return (
    <section className="text-center py-20">
      <h1 className={"text-3xl font-semibold " + (success ? "text-green-600" : "text-red-600")}>
        {success ? "Оплата прошла успешно!" : "Оплата не удалась"}
      </h1>
      <p className="mt-2 text-gray-600">
        {success ? "Спасибо за покупку. Чек отправлен на e-mail." : "Попробуйте ещё раз или смените способ оплаты."}
      </p>
      <div className="mt-6">
        <Link to="/catalog" className="btn">Вернуться в каталог</Link>
      </div>
    </section>
  )
}
