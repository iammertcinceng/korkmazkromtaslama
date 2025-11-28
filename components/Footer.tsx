export default function Footer() {
    return (
        <footer className="bg-black text-white py-8 border-t border-white/10">
            <div className="container mx-auto px-4 text-center">
                <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} MSA KORKMAZ Silindirik Taşlama ve Sert Krom. Tüm hakları saklıdır.
                </p>
            </div>
        </footer>
    );
}
