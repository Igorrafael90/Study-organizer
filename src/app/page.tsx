import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [Email, setEmail] = useState("")
  const [Confemail, setConfemail] = useState("")
  const [Password, setpassword] = useState("")
  const [Confpassword, setConfpassword] = useState("")
  const [Mode, setmode] = useState(true)
  return (
    <>
      <header>

      </header>
      <main>
        <div>

        </div>
        {Mode == true?(
          <section>

          </section>
        ):(
          <section>
            
          </section>
        )}
      </main>
    </>
  );
}
