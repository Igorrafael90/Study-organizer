import { useState } from "react"

export default function Main_page() {
    const [Mode, setMode] = useState(true)
    const [Active, setActive] = useState<string>("Main")
    return (
        <>
            <main>
                <section>
                    <div>

                    </div>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </section>
                <section>
                    <h1></h1>
                    <div>

                    </div>
                    <div>

                    </div>
                    <div>

                    </div>
                    <div>

                    </div>
                </section>
            </main>
        </>
    )
}