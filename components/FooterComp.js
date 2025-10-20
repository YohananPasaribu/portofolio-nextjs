import 'bootstrap/dist/css/bootstrap.min.css';
import '@/styles/globals.css';
import NavbarComp from '@/components/NavbarComp';
import FooterComp from '@/components/FooterComp';

export default function App({ Component, pageProps }) {
return (
    <div className="d-flex flex-column min-vh-100">
    <NavbarComp />
    <main className="flex-fill">
        <Component {...pageProps} />
    </main>
    <FooterComp />
    </div>
);
}
