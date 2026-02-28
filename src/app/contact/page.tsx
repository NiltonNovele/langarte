"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Phone, Mail, Clock } from "lucide-react";

const faqs = [
  {
    question: "Como posso rastrear a minha encomenda?",
    answer:
      "Depois de concluir a compra, você receberá um email com o link de rastreio da sua encomenda.",
  },
  {
    question: "Quais são os métodos de pagamento aceites?",
    answer:
      "Aceitamos MPESA, EMOLA, MKESH, cartões de crédito/débito e pagamento na entrega.",
  },
  {
    question: "Posso devolver ou trocar um produto?",
    answer:
      "Sim! Consulte a nossa política de devoluções e trocas para mais informações.",
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui você pode integrar com backend ou serviço de email
    alert("Mensagem enviada com sucesso!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
        Contacte-nos
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* CONTACT FORM */}
        <div className="bg-white shadow-lg rounded-xl p-6 md:p-8 flex flex-col gap-6">
          <p className="text-gray-600 mb-4">
            Preencha o formulário abaixo e responderemos o mais rápido possível.
          </p>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Nome completo"
              value={formData.name}
              onChange={handleChange}
              className="border-b border-gray-200 py-2 outline-none placeholder-gray-400 focus:border-gray-800 transition"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="border-b border-gray-200 py-2 outline-none placeholder-gray-400 focus:border-gray-800 transition"
              required
            />
            <input
              type="text"
              name="subject"
              placeholder="Assunto"
              value={formData.subject}
              onChange={handleChange}
              className="border-b border-gray-200 py-2 outline-none placeholder-gray-400 focus:border-gray-800 transition"
              required
            />
            <textarea
              name="message"
              placeholder="Mensagem"
              value={formData.message}
              onChange={handleChange}
              className="border-b border-gray-200 py-2 outline-none placeholder-gray-400 focus:border-gray-800 transition resize-none h-32"
              required
            />
            <button
              type="submit"
              className="bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300"
            >
              Enviar Mensagem
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* CONTACT INFO & FAQ */}
        <div className="flex flex-col gap-8">
          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-800">Informações de Contato</h2>
            <div className="flex items-center gap-2 text-gray-600">
              <MapPin className="w-5 h-5 text-gray-800" /> Rua Principal, Nº123, Maputo
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Phone className="w-5 h-5 text-gray-800" /> +258 84 123 4567
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Mail className="w-5 h-5 text-gray-800" /> contacto@langarte.tees
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5 text-gray-800" /> Seg – Sex: 08:00 – 18:00
            </div>
          </div>

          {/* FAQ */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-800">Perguntas Frequentes</h2>
            <div className="flex flex-col gap-2">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition"
                >
                  <summary className="cursor-pointer font-medium text-gray-700">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-gray-600 text-sm">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2 mt-4">
            <button
              onClick={() => window.open("/terms", "_blank")}
              className="text-gray-800 hover:text-gray-900 underline text-sm transition"
            >
              Termos e Condições
            </button>
            <button
              onClick={() => window.open("/privacy", "_blank")}
              className="text-gray-800 hover:text-gray-900 underline text-sm transition"
            >
              Política de Privacidade
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;