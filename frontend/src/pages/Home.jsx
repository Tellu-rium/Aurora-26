const Home = () => {
    return (
        <div >
            {/* navbar here */}

            <video class = "w-screen mx-auto object-cover fixed -z-10 my-0 inset-0 h-screen" autoPlay muted loop id="bg-video">
            <source src="./AuroraBgClip.mp4"/>
            </video>


            <div class="flex flex-col m-10 items-center justify-center mx-auto">
                <span class=" aurora-shift font-bold font-[Centrion] flex text-6xl text-center">Aurora 2026</span>
                <div class=" w-[320px] md:w-[700px] flex-wrap">
                    <p class="flex font-medium text-white flex-wrap text-xl content-center m-10 mx-auto text-center">Get ready to embark on an unforgettable journey into the realms of technology with TechWeek: Aurora, brought to you by ISTE Manipal. This year, we're taking it to the next level with an incredible lineup of student workshops that cover a wide range of technical domains, from software to collaborating with esteemed student bodies from MIT.</p>

                    <button class="block relative overflow-hidden group mx-auto bg-blue-600/20 p-4 border-2 border-blue-900 rounded-2xl text-white transition-transform duration-300 hover:-translate-y-1 "><span class="relative z-10">Register now!</span>


                        <span
                            class="absolute inset-0 -left-full w-1/3 bg-linear-to-r from-transparent via-white/40 to-transparent
                                    group-hover:left-full transition-all duration-700 ease-out"
                        ></span>
                    </button>

                    <p class=" mx-auto m-5 text-center "> timer here</p>

                    {/* speaker section */}
                    <div class="py-5">
                        <h1 class=" font-bold font-['Stick_No_Bills'] text-white  text-center text-5xl">Speakers</h1>
                        <div class="flex md:flex-row flex-col mx-auto justify-center ">

                            <div class="rounded-md justify-between h-90 m-4 flex flex-col mx-auto w-80 border-2 shadow-2xl shadow-[#7b5cff]">
                                <img class="content-center mx-auto m-3 " src="speakerImg" alt="speaker1 image"></img>
                                <h1 class="mb-5 mx-auto text-center align-bottom text-white  text-3xl font-medium">Speaker1 name</h1>

                            </div>

                            <div class="rounded-md justify-between h-90 m-4 flex flex-col mx-auto w-80 border-2 shadow-2xl shadow-[#7b5cff]">
                                <img class="content-center mx-auto m-3 " src="speakerImg" alt="speaker2 image"></img>
                                <h1 class="mb-5 mx-auto text-center text-white  align-bottom  text-3xl font-medium">Speaker2 name</h1>

                            </div>


                        </div>
                    </div>

                    {/*partners section */}

                    <div class="py-5">
                        <h1 class="font-bold font-['Stick_No_Bills'] text-white  text-center text-5xl">Partners</h1>
                        <div class="flex flex-col md:flex-row justify-evenly">
                            <div class="rounded-md border-2 border-white shadow-2xl shadow-[#7b5cff]/50 px-7 m-4 w-fit h-[70px] mx-auto">
                                <h1>Partner1</h1>
                            </div>
                            <div class="rounded-2xl border-2 border-white shadow-2xl shadow-[#7b5cff]/50 px-7 m-4 w-fit h-[70px] mx-auto">
                                <h1>Partner1</h1>
                            </div>
                            <div class="rounded-2xl border-2 border-white shadow-2xl shadow-[#7b5cff]/50 px-7 m-4 w-fit h-[70px] mx-auto">
                                <h1>Partner1</h1>
                            </div>
                        </div>
                    </div>

                    {/* timeline here */}


                    {/* hackathon card */}
                    <div class="py-5">
                        <h1 class="font-bold font-['Stick_No_Bills'] text-white  text-center text-5xl">Hackathon</h1>

                        <div class="mx-auto max-w-[500px]  h-60 bg-black/10 flex rounded-2xl items-center justify-center hover:bg-black hover:border-2 hover:border-white hover:text-white">
                            <h3 class="text-2xl text-center ">Devsprint</h3>

                        </div>
                    </div>


                    {/* Sponsors  */}



                </div>
                <div class="py-5">
                    <h1 class="font-bold font-['Stick_No_Bills'] text-white  text-center text-5xl">Sponsors</h1>

                    <div class="flex flex-wrap flex-col  md:flex-row md:p-3 gap-4  p-3 justify-center mx-auto">

                        <div class="shadow-2xl bg-violet-800/40 shadow-[#5b45be] px-7 m-4 w-60 h-60  mx-auto hover:-translate-y-2.5 ease-in-out  duration-175">
                            <h1>Sponsor3</h1>

                        </div>
                        <div class="shadow-2xl bg-violet-800/40 shadow-[#5b45be] px-7 m-4 w-60 h-60  mx-auto hover:-translate-y-2.5 ease-in-out  duration-175">
                            <h1>Sponsor3</h1>

                        </div>
                        <div class="  shashadow-2xl bg-violet-800/40 shadow-[#5b45be]xl shadow-[#7b5cff]/20 px-7 m-4 w-60 h-60  mx-auto hover:-translate-y-2.5 ease-in-out  duration-175">
                            <h1>Sponsor3</h1>

                        </div>
                        <div class="  shadow-2xl bg-violet-800/40 shadow-[#5b45be] px-7 m-4 w-60 h-60  mx-auto hover:-translate-y-2.5 ease-in-out  duration-175">
                            <h1>Sponsor3</h1>

                        </div>


                    </div>
                </div>


                {/* Media partner */}

                <div class="py-5">
                        <h1 class="font-bold font-['Stick_No_Bills'] text-white  text-center text-5xl">Media partner</h1>

                        <div class="mx-auto max-w-[500px] w-70  h-60 bg-black/10 flex flex-col p-3 text-center rounded-2xl items-center justify-center hover:bg-black hover:border-2 hover:border-white">
                            <h3 class="text-2xl font-medium text-white  text-center ">MIT POST</h3>
                            <p class = "text-white">The MIT Post joins Aurora 2025 as our Official Media Partner, bringing the event to life with exclusive coverage!</p>
                        </div>
                    </div>
            </div>
        </div>


    )
}
export default Home