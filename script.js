function enterSystem() {
    // মিউজিক চালু করা
    var audio = document.getElementById("hackerAudio");
    audio.play();

    // স্ক্রিন পরিবর্তন
    document.getElementById("welcome-screen").classList.add("hidden");
    document.getElementById("main-content").classList.remove("hidden");
    
    // কনসোল মেসেজ (অপশনাল)
    console.log("Access Granted... Welcome Ajoy!");
}
