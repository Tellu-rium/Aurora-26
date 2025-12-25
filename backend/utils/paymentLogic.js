export const calculatePayment = (requestedEvents = [], user) => {
    let paymentRequired = false;
    let amount = 0;
    let unlockEvents = [];
  
    const workshops = [
      "workshop1",
      "workshop2",
      "workshop3",
      "workshop4",
      "workshop5",
      "workshop6"
    ];
  
    const wantsWorkshop = requestedEvents.some(e => workshops.includes(e));
    const wantsSpeaker = requestedEvents.includes("speaker");
    const wantsCTF = requestedEvents.includes("ctf");
  
    /* ---------------- WORKSHOPS ---------------- */
    if (wantsWorkshop) {
      paymentRequired = true;
      amount += 500;
  
      // Unlock ALL workshops + speaker
      unlockEvents.push(...workshops, "speaker");
    }
  
    /* ---------------- SPEAKER ---------------- */
    if (wantsSpeaker && !wantsWorkshop) {
      paymentRequired = true;
      amount += 200;
      unlockEvents.push("speaker");
    }
  
    /* ---------------- CTF ---------------- */
    if (wantsCTF) {
      paymentRequired = true;
      amount += 300;
      unlockEvents.push("ctf");
    }
  
    // Remove duplicates
    unlockEvents = [...new Set(unlockEvents)];
  
    return {
      paymentRequired,
      amount,
      unlockEvents
    };
  };
  