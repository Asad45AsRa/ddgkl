import "@/styles/globals.css";
import "@/styles/gift3d.css";
import Nav from "@/components/Nav";
import FX3D from "@/components/FX3D";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <FX3D />
      <Nav />
    </>
  );
}