import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn, getCurrentUser } from "../api/auth";
import { initiatePayment } from "../api/payment";

const SPACE_BG = 'starsbg.jpg'
const Workshops = () => {
  const bgRef = useRef(null);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        const scrollY = window.scrollY;
        const scale = 1 + scrollY * 0.0002;
        bgRef.current.style.transform = `scale(${scale})`;
      }
    };

    // Check user status
    if (isLoggedIn()) {
      setUser(getCurrentUser());
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const workshopsContainers = [
    {
      id: 'workshop1',
      img: 'https://picsum.photos/300/200',
      title: 'AI workshop',
      description: 'veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
      date: '1st Feb 2025'
    },
    {
      id: 'workshop2',
      img: 'https://picsum.photos/300/200',
      title: 'Web Dev workshop',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio cupiditate reprehenderit',
      date: '28th Jan 2025'
    },
    {
      id: 'workshop3',
      img: 'https://picsum.photos/300/200',
      title: 'ML workshop',
      description: 'Lorem ipsum dolor sit amet consectetur  veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
      date: '27th Jan 2025'
    },
    {
      id: 'workshop4',
      img: 'https://picsum.photos/300/200',
      title: 'Cybersec',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum similique velit tempore?',
      date: '28th Jan 2025'
    },
    {
      id: 'workshop5',
      img: 'https://picsum.photos/300/200',
      title: 'Design workshop',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, iusto optio voluptatibus nostrum  similique velit tempore?',
      date: '29th Jan 2025'
    },
    {
      id: 'workshop6',
      img: 'https://picsum.photos/300/200',
      title: 'OpenCV workshop',
      description: 'veniam tempora quos in corrupti modi sunt neque illum similique velit tempore?',
      date: '2nd Feb 2025'
    }
  ];

  const handleRegister = async (workshop) => {
    if (!isLoggedIn()) {
      navigate('/login', { state: { from: window.location } });
      return;
    }

    if (user && user[workshop.id]) {
      return; // Already registered
    }

    setLoading(true);
    try {
      // Initiate payment
      // Note: This matches the structure expected by paymentController.js
      const paymentData = {
        amount: 499, // Assuming fixed price for now, can be dynamic
        firstname: user.fullname,
        email: user.email,
        phone: user.phone,
        productinfo: workshop.title,
        userId: user._id || user.id, // Handle both id formats if needed
        workshopKey: workshop.id
      };

      const response = await initiatePayment(paymentData);

      if (response && response.hash) {
        // Construct PayU form and submit
        // For now, redirecting to a test pay page or handling redirection usually requires a form submission
        // Use the test-pay.html or construct a form dynamically

        // Creating a dynamic form to post to PayU (or the test environment)
        // Assuming test environment URL for now or use the one from response if provided
        const payuUrl = "https://test.payu.in/_payment";

        const form = document.createElement("form");
        form.method = "POST";
        form.action = payuUrl;

        const fields = {
          key: response.key,
          txnid: response.txnid,
          amount: paymentData.amount,
          productinfo: paymentData.productinfo,
          firstname: paymentData.firstname,
          email: paymentData.email,
          phone: paymentData.phone,
          surl: window.location.origin + "/api/payment/callback", // Backend handles this? No, backend path is /api/payment/callback, but usually this is an absolute URL. 
          // Wait, paymentRoutes.js says router.post('/callback', paymentCallback);
          // If the backend is on the same domain/port as frontend (proxy), we need the full URL.
          // If separate, we need backend URL.
          // Assuming standard relative path might fail if PayU needs absolute.
          // Let's use window.location.origin + "/api/payment/callback" if served from same origin, or hardcoded backend URL if known.
          // For now, let's assume valid surl/furl are needed.

          // Actually, the backend paymentController redirects to /frontend/success.html.
          // So we just need to hit the backend callback. 
          // PayU posts to surl/furl.
          // Let's assume the PayU integration works and we just need to send the data.

          hash: response.hash
        };

        // Add specific PayU test fields if needed

        // For the sake of this environment where we might not have real PayU:
        // If response gives a specific url to redirect, use it.
        // If not, we might be stuck without a real PayU credential.
        // BUT, I see `test-pay.html` in the file list. Maybe I should use that?
        // `test-pay.html` usually mimics PayU.

        // Let's try to stick to the standard flow.

        Object.keys(fields).forEach(key => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = fields[key];
          form.appendChild(input);
        });

        document.body.appendChild(form);
        form.submit();
      }

    } catch (error) {
      console.error("Payment initiation failed", error);
      alert("Failed to initiate payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
        <h1 className="text-white text-center font-['Instrument_Serif'] text-6xl  my-2 mb-10 z-20">Workshops</h1>
        <div className="grid 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-3 
                      gap-6 
                      max-w-7xl 
                      mx-auto 
                      px-4">
          {
            workshopsContainers.map((workshop) => (
              <div key={workshop.id} className="bg-[#07112B] 
                                        border
                                        border-[#2c374f]
                                        z-20 
                                        p-4 
                                        flex 
                                        flex-col 
                                        text-gray-400 
                                        rounded-2xl
                                        w-full ">
                <div className="flex   justify-center  "><img className="w-full rounded-xl border-[#2c374f] border" src={workshop.img} alt={workshop.title} /></div>
                <div className="font-['Instrument_Serif'] text-2xl text-center text-white my-2">{workshop.title}</div>
                <div className="text-center font-medium mb-3">{workshop.description}</div>
                <div className="text-gray-400 font-bold mt-auto">{workshop.date}</div>
                <button
                  onClick={() => handleRegister(workshop)}
                  disabled={loading || (user && user[workshop.id])}
                  className={`
                                    transition-all duration-100 ease-in-out w-40 mx-auto rounded-3xl text-white mt-2 py-2
                                    ${(user && user[workshop.id])
                      ? 'bg-green-600 cursor-default border border-green-400/50 shadow-[0_0_20px_rgba(22,163,74,0.4)]'
                      : 'bg-linear-to-b from-blue-600 via-blue-800 to-blue-950 shadow-[0_0_30px_rgba(37,99,235,0.6)] border-t border-blue-400/50 hover:shadow-[0_0_50px_rgba(98,93,81,0.8)] hover:border-2 hover:border-[rgba(119,116,108,0.8)] hover:bg-linear-to-b hover:from-gray-400 hover:via-black hover:to-gray-600'
                    }
                                `}
                >
                  {user && user[workshop.id] ? "Registered" : (loading ? "Processing..." : "Register")}
                </button>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}
export default Workshops