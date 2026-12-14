
const heartLayer = document.querySelector('.floating-hearts');
const hearts = ['♡', '♥', '✧'];

function floatHeart() {
  const el = document.createElement('span');
    el.className = 'float-heart';
      el.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        el.style.left = Math.random() * 100 + '%';
          el.style.fontSize = (12 + Math.random() * 20) + 'px';
            el.style.animationDuration = (8 + Math.random() * 8) + 's';

              heartLayer.appendChild(el);
                setTimeout(() => el.remove(), 17000);
                }

                setInterval(floatHeart, 850);


                // Open birthday letter
                document.getElementById('openLetter').addEventListener('click', () => {
                  document.getElementById('letter').scrollIntoView({
                      behavior: 'smooth'
                        });

                          burst(45);
                          });


                          // Confetti animation
                          function burst(count = 80) {
                            const colors = [
                                '#ff9dbd',
                                    '#ffe3a8',
                                        '#ffffff',
                                            '#c9a7ff',
                                                '#ff719f'
                                                  ];

                                                    for (let i = 0; i < count; i++) {
                                                        const bit = document.createElement('i');

                                                            bit.className = 'confetti';
                                                                bit.style.left = Math.random() * 100 + 'vw';
                                                                    bit.style.background = colors[
                                                                          Math.floor(Math.random() * colors.length)
                                                                              ];
                                                                                  bit.style.animationDuration = (2.2 + Math.random() * 2.5) + 's';
                                                                                      bit.style.animationDelay = Math.random() * .5 + 's';
                                                                                          bit.style.transform = `rotate(${Math.random() * 360}deg)`;

                                                                                              document.body.appendChild(bit);

                                                                                                  setTimeout(() => bit.remove(), 5200);
                                                                                                    }
                                                                                                    }


                                                                                                    // Birthday wish button
                                                                                                    document.getElementById('wishBtn').addEventListener('click', () => {
                                                                                                      burst(130);

                                                                                                        document.getElementById('wishResult').textContent =
                                                                                                            'May the universe save its loveliest surprises just for you. ✨';

                                                                                                              document.getElementById('wishBtn').textContent =
                                                                                                                  'Wish sent with love ♥';
                                                                                                                  });


                                                                                                                  // =====================================
                                                                                                                  // HAPPY BIRTHDAY MUSIC 🎂
                                                                                                                  // =====================================

                                                                                                                  let audioCtx = null;
                                                                                                                  let playing = false;
                                                                                                                  let timer = null;
                                                                                                                  let noteIndex = 0;

                                                                                                                  // Musical notes (frequencies in Hz)
                                                                                                                  const NOTES = {
                                                                                                                    C4: 261.63,
                                                                                                                      D4: 293.66,
                                                                                                                        E4: 329.63,
                                                                                                                          F4: 349.23,
                                                                                                                            G4: 392.00,
                                                                                                                              A4: 440.00,
                                                                                                                                B4: 493.88,
                                                                                                                                  C5: 523.25
                                                                                                                                  };

                                                                                                                                  // Happy Birthday melody
                                                                                                                                  // Each entry contains note and duration in beats.
                                                                                                                                  // A null note represents a short rest.

                                                                                                                                  const melody = [
                                                                                                                                    ['G4', 0.75],
                                                                                                                                      ['G4', 0.25],
                                                                                                                                        ['A4', 1],
                                                                                                                                          ['G4', 1],
                                                                                                                                            ['C5', 1],
                                                                                                                                              ['B4', 2],

                                                                                                                                                ['G4', 0.75],
                                                                                                                                                  ['G4', 0.25],
                                                                                                                                                    ['A4', 1],
                                                                                                                                                      ['G4', 1],
                                                                                                                                                        ['D4', 1],
                                                                                                                                                          ['C5', 2],

                                                                                                                                                            ['G4', 0.75],
                                                                                                                                                              ['G4', 0.25],
                                                                                                                                                                ['G5', 1],
                                                                                                                                                                  ['E4', 1],
                                                                                                                                                                    ['C5', 1],
                                                                                                                                                                      ['B4', 1],
                                                                                                                                                                        ['A4', 2],

                                                                                                                                                                          ['F4', 0.75],
                                                                                                                                                                            ['F4', 0.25],
                                                                                                                                                                              ['E4', 1],
                                                                                                                                                                                ['C5', 1],
                                                                                                                                                                                  ['D4', 1],
                                                                                                                                                                                    ['C5', 2]
                                                                                                                                                                                    ];

                                                                                                                                                                                    // Add G5 to the note collection
                                                                                                                                                                                    NOTES.G5 = 784.00;

                                                                                                                                                                                    const beatDuration = 380;

                                                                                                                                                                                    function playNote() {
                                                                                                                                                                                      if (!playing || !audioCtx) return;

                                                                                                                                                                                        if (noteIndex >= melody.length) {
                                                                                                                                                                                            noteIndex = 0;
                                                                                                                                                                                              }

                                                                                                                                                                                                const [note, beats] = melody[noteIndex++];

                                                                                                                                                                                                  if (!note) return;

                                                                                                                                                                                                    const osc = audioCtx.createOscillator();
                                                                                                                                                                                                      const gain = audioCtx.createGain();

                                                                                                                                                                                                        osc.type = 'sine';
                                                                                                                                                                                                          osc.frequency.value = NOTES[note];

                                                                                                                                                                                                            const now = audioCtx.currentTime;
                                                                                                                                                                                                              const duration = beats * beatDuration / 1000;

                                                                                                                                                                                                                gain.gain.setValueAtTime(0.0001, now);
                                                                                                                                                                                                                  gain.gain.exponentialRampToValueAtTime(0.07, now + 0.04);
                                                                                                                                                                                                                    gain.gain.exponentialRampToValueAtTime(
                                                                                                                                                                                                                        0.0001,
                                                                                                                                                                                                                            now + duration * 0.9
                                                                                                                                                                                                                              );

                                                                                                                                                                                                                                osc.connect(gain);
                                                                                                                                                                                                                                  gain.connect(audioCtx.destination);

                                                                                                                                                                                                                                    osc.start(now);
                                                                                                                                                                                                                                      osc.stop(now + duration);
                                                                                                                                                                                                                                      }


                                                                                                                                                                                                                                      // Start / Stop music
                                                                                                                                                                                                                                      document.getElementById('musicBtn').addEventListener('click', async () => {
                                                                                                                                                                                                                                        const btn = document.querySelector('#musicBtn span');

                                                                                                                                                                                                                                          if (!audioCtx) {
                                                                                                                                                                                                                                              audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                  if (audioCtx.state === 'suspended') {
                                                                                                                                                                                                                                                      await audioCtx.resume();
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                          playing = !playing;

                                                                                                                                                                                                                                                            if (playing) {
                                                                                                                                                                                                                                                                noteIndex = 0;

                                                                                                                                                                                                                                                                    playNote();

                                                                                                                                                                                                                                                                        timer = setInterval(() => {
                                                                                                                                                                                                                                                                              if (playing) playNote();
                                                                                                                                                                                                                                                                                  }, beatDuration);

                                                                                                                                                                                                                                                                                      btn.textContent = 'Sound on';
                                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                                            clearInterval(timer);
                                                                                                                                                                                                                                                                                                noteIndex = 0;
                                                                                                                                                                                                                                                                                                    btn.textContent = 'Sound off';
                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                      });


                                                                                                                                                                                                                                                                                                      // =====================================
                                                                                                                                                                                                                                                                                                      // PERSONALISATION
                                                                                                                                                                                                                                                                                                      // =====================================

                                                                                                                                                                                                                                                                                                      const birthdayName = 'Ragavi';

                                                                                                                                                                                                                                                                                                      document.getElementById('herName').textContent = birthdayName;


                                                                                                                                                                                                                                                                                                      // =====================================
                                                                                                                                                                                                                                                                                                      // SERVICE WORKER
                                                                                                                                                                                                                                                                                                      // =====================================

                                                                                                                                                                                                                                                                                                      if ('serviceWorker' in navigator && location.protocol !== 'file:') {
                                                                                                                                                                                                                                                                                                        window.addEventListener('load', () => {
                                                                                                                                                                                                                                                                                                            navigator.serviceWorker
                                                                                                                                                                                                                                                                                                                  .register('./sw.js')
                                                                                                                                                                                                                                                                                                                        .catch(() => {});
                                                                                                                                                                                                                                                                                                                          });
                                                                                                                                                                                                                                                                                                                          }
                                                                                                                                                                                                                                                                                                                          