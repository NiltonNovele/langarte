import Image from "next/image";
import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-20 bg-gray-900 text-gray-400 rounded-2xl px-6 md:px-12 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* BRAND SECTION */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Langarte.Tees" width={40} height={40} />
            <p className="text-lg font-semibold tracking-wide text-white">
              Langarte.Tees
            </p>
          </Link>

          <p className="text-sm leading-relaxed">
            Moda urbana moderna com identidade própria. 
            Criamos peças minimalistas, confortáveis e autênticas 
            para quem valoriza estilo e personalidade.
          </p>

          {/* SOCIALS */}
          <div className="flex gap-4 pt-2">
            <Link href="#" className="hover:text-white transition-colors duration-200">
              <Instagram size={20} />
            </Link>
            <Link href="#" className="hover:text-white transition-colors duration-200">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="hover:text-white transition-colors duration-200">
              <Twitter size={20} />
            </Link>
            <Link href="#" className="hover:text-white transition-colors duration-200">
              <Mail size={20} />
            </Link>
          </div>
        </div>

        {/* LINKS LOJA */}
        <div className="flex flex-col gap-3">
          <p className="text-white font-medium mb-2">Loja</p>
          <Link href="/" className="hover:text-white transition">
            Todos os Produtos
          </Link>
          <Link href="/" className="hover:text-white transition">
            Novas Chegadas
          </Link>
          <Link href="/" className="hover:text-white transition">
            Mais Vendidos
          </Link>
          <Link href="/" className="hover:text-white transition">
            Promoções
          </Link>
        </div>

        {/* LINKS EMPRESA */}
        <div className="flex flex-col gap-3">
          <p className="text-white font-medium mb-2">Empresa</p>
          <Link href="/" className="hover:text-white transition">
            Sobre Nós
          </Link>
          <Link href="/contact" className="hover:text-white transition">
            Contacto
          </Link>
          <Link href="/" className="hover:text-white transition">
            Blog
          </Link>
          <Link href="/" className="hover:text-white transition">
            Programa de Afiliados
          </Link>
        </div>

        {/* NEWSLETTER */}
        
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-800 my-8" />

      {/* BOTTOM BAR */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>© 2026 Langarte.Tees. Todos os direitos reservados.</p>
        <p>
          Desenvolvido pela{" "}
          <Link
            href="https://www.synctechx.com"
            target="_blank"
            className="text-white font-medium hover:underline"
          >
            Synctechx
          </Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;