import Head from "next/head";
import { Gift, Hero, Quotes, Wishes } from "@/components/Story";
import { Shayari, Reasons, Letter } from "@/components/Romance";
import BirthdayFooter from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Head><title>Happy Birthday Inshira</title></Head>
      <Gift>
        <Hero />
        <Quotes />
        <Wishes />
        <Shayari />
        <Letter />
        <Reasons />
        <BirthdayFooter />
      </Gift>
    </>
  );
}
