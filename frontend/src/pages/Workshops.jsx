import { useEffect, useRef } from "react";

const SPACE_BG='starsbg.jpg'
const Workshops = ()=> {
    const bgRef = useRef(null);
      useEffect(() => {
        const handleScroll = () => {
          if (bgRef.current) {
            const scrollY = window.scrollY;
            // The scale starts at 1 and increases very slowly (0.0002 per pixel)
            // Adjust the 0.0002 number to make it zoom faster or slower
            const scale = 1 + scrollY * 0.0002; 
            
            // We use direct DOM manipulation for performance (avoids React re-renders)
            bgRef.current.style.transform = `scale(${scale})`;
          }
        };
    
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);

      const workshopsContainers=[
        {
        img:'https://picsum.photos/300/200',
        title: 'AI workshop',
        description: 'veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
        date:'1st Feb 2025' },
        {
            img:'https://picsum.photos/300/200',
        title: 'Web Dev workshop',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio cupiditate reprehenderit' ,
        date:'1st Feb 2025' 

        },
        {
            img:'https://picsum.photos/300/200',
        title: 'ML workshop',
        description: 'Lorem ipsum dolor sit amet consectetur  veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
        date:'1st Feb 2025' 

        },
        {
            img:'https://picsum.photos/300/200',
        title: 'Cybersec',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum similique velit tempore?',
        date:'1st Feb 2025' 

        },
        {
        img:'https://picsum.photos/300/200',
        title: 'Design workshop',
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum  similique velit tempore?',
        date:'1st Feb 2025' 

        }
      ]
    return (
        <div>
            <div 
        ref={bgRef}
        className="fixed inset-0 z-0 pointer-events-none will-change-transform"
        style={{
          backgroundImage: `url(${SPACE_BG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'transform 0.1s linear' 
        }}
      />

        <div className="flex flex-col justify-center content-center my-8">
            <h1 className="text-white text-center font-['Instrument_Serif'] text-6xl z-20">Workshops</h1>
            <div class="Inner container " className="grid 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-3 
                      gap-6 
                      max-w-7xl 
                      mx-auto 
                      px-4">
                { 
                    workshopsContainers.map((workshop)=>(
                        <div className="bg-[#07112B] 
                                        border
                                        border-[#2c374f]
                                        z-20 
                                        p-4 
                                        flex 
                                        flex-col 
                                        text-gray-400 
                                        rounded-2xl
                                        w-full ">
                            <div className="flex justify-center my-2 "><img className="rounded-xl border-[#2c374f] border"  src={workshop.img}/></div>
                            <div  className="font-['Instrument_Serif'] text-2xl text-center text-white my-2">{workshop.title}</div>
                            <div className="text-center font-medium mb-3">{workshop.description}</div>
                            <div className="text-gray-400 ml-3">{workshop.date}</div>
                        </div>
                    ))
                }
            </div>
        </div>
        </div>
    )
}
export default Workshops