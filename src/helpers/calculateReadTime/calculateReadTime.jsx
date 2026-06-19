function calculateReadTime(text) {
    const words = text.trim().split(/\s+/).length // telt alle woorden
    const minutes = (words/100) * 0.3
    return Math.ceil(minutes)
}

export default calculateReadTime;

// trim(): haalt spaties weg aan het begin en eind
// split() scheidt op basis van wat wordt aangegeven om op te splitsen, en doet het daarna in een array

// /\s+/ :
//       /   /    begin en einde van regex
//       \s       whitespace karakter
//       +          één of meer keer
// Match.ceil : rond naar boven af