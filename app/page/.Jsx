import { useState } from "react";

export default function ImmigrationLandingPage() {
  const [form, setForm] = useState({ name: "", phone: "", destination: "", visa: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = `Nom: ${form.name}%0ATel: ${form.phone}%0ADestination: ${form.destination}%0AVisa: ${form.visa}`;
    window.open(`https://wa.me/237688050679?text=${message}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}
      <section className="px-6 py-20 text-center">
        <img src="/logo.png" alt="logo" className="mx-auto mb-6 w-40" />

        <h1 className="text-4xl md:text-6xl font-bold">
          Obtenez votre visa avec une <span className="text-yellow-400">stratégie professionnelle</span>
        </h1>

        <p className="mt-6 text-gray-300 max-w-xl mx-auto">
          Nous accompagnons les candidats à structurer un dossier solide pour maximiser leurs chances.
        </p>

        <a href="https://wa.me/237688050679" className="mt-8 inline-block bg-yellow-400 text-black px-6 py-4 rounded-xl font-bold">
          WhatsApp direct
        </a>
      </section>

      {/* FORMULAIRE */}
      <section className="px-6 py-20 bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-10">Analyse gratuite de votre profil</h2>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4">
          <input name="name" placeholder="Nom complet" onChange={handleChange} className="w-full p-4 rounded-xl text-black" required />
          <input name="phone" placeholder="Téléphone" onChange={handleChange} className="w-full p-4 rounded-xl text-black" required />
          <input name="destination" placeholder="Destination" onChange={handleChange} className="w-full p-4 rounded-xl text-black" required />
          <input name="visa" placeholder="Type de visa" onChange={handleChange} className="w-full p-4 rounded-xl text-black" required />

          <button className="w-full bg-yellow-400 text-black p-4 rounded-xl font-bold">
            Envoyer et être contacté
          </button>
        </form>
      </section>

      {/* PAIEMENT */}
      <section className="px-6 py-20 text-center">
        <h2 className="text-3xl font-bold">Paiement sécurisé</h2>
        <p className="mt-4 text-gray-300">Réservez votre accompagnement dès maintenant</p>

        <div className="mt-8 flex flex-col md:flex-row justify-center gap-4">
          <a href="https://wa.me/237688050679" className="bg-yellow-400 text-black px-6 py-4 rounded-xl font-bold">
            Payer via WhatsApp
          </a>
          <a href="#" className="border px-6 py-4 rounded-xl">
            Mobile Money (à connecter)
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-gray-500 text-sm">
        ETS NEW WORLD SERVICES • Douala Cameroun • +237 688050679
      </footer>
    </div>
  );
}
