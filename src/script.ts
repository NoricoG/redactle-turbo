const defaultGuesses = [
    ['a', 'an', 'it', 'the'],  // articles
    ['he', 'her', 'him', 'his', 'its', 'she', 'that', 'their', 'them', 'these', 'they', 'this', 'those', 'whose'],  // pronouns
    ['here', 'how', 'now', 'then', 'there', 'who', 'which', 'when', 'where', 'why'],  // question words & adverbs
    ['are', 'be', 'become', 'became', 'been', 'can', 'could', 'did', 'does', 'got', 'had', 'has', 'have', 'having', 'is', 'known', 'may', 'might', 'use', 'was', 'went', 'were', 'will', 'would'],  // verbs
    ['about', 'after', 'against', 'among', 'around', 'at', 'before', 'by', 'during', 'for', 'from', 'in', 'including', 'into', 'near', 'of', 'on', 'over', 'since', 'than', 'through', 'to', 'under', 'well', 'with', 'within', 'without'],  // prepositions
    ['also', 'although', 'and', 'as', 'but', 'however', 'if', 'not', 'or', 'so', 'then'],  // conjunctions
    ['day', 'name', 'number', 'place', 'year'], // nouns
    ['always', 'current', 'currently', 'earlier', 'early', 'ever', 'final', 'last', 'late', 'later', 'middle', 'never', 'oldest', 'previously', 'sometimes', 'youngest'],  // time/order
    ['all', 'almost', 'any', 'best', 'both', 'each', 'either', 'especially', 'every', 'just', 'less', 'many', 'most', 'much', 'more', 'most', 'neither', 'no', 'none', 'often', 'only', 'other', 'some', 'such', 'very', 'quite'],  // quantifiers
    ['big', 'biggest', 'few', 'high', 'highest', 'large', 'largest', 'little', 'long', 'low', 'most', 'short', 'small', 'smallest'],  // size/amount
    ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'],  // letters
    ['i', 'ii', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'],  // numbers (words & roman)
    ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'],  // ordinals
    ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th', '13th', '14th', '15th', '16th', '17th', '18th', '19th', '20th', '21st'],  // ordinals (numeric)
    ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'],  // months
    ['animal', 'century', 'city', 'country', 'history', 'war'],  // common topics
    ['africa', 'african', 'america', 'american', 'asia', 'asian', 'british', 'china', 'chinese', 'europe', 'european', 'france', 'french', 'germany', 'german', 'india', 'indian', 'nation', 'nations', 'russia', 'state', 'states', 'united', 'us', 'world'],  // geography
    ['above', 'below', 'down', 'north', 'northern', 'east', 'eastern', 'south', 'southern', 'up', 'west', 'western']  // directions
].flat();

document.addEventListener('DOMContentLoaded', () => {
    loadWikiPage();

    const guessInput = document.getElementById('guess-input') as HTMLInputElement;
    guessInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            enterGuess();
        }
    });
});

function indicateProgress() {
    document.getElementById('page-title').innerHTML += '.';
}

async function loadWikiPage() {
    indicateProgress()

    // get random page
    const minSize = 150000; // bytes
    fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&list=random&formatversion=2&rnnamespace=0&rnfilterredir=nonredirects&rnminsize=${minSize}&rnlimit=1&origin=*`)
        .then(response => response.json())
        .then(data => {
            indicateProgress()

            const pageId = data['query']['random'][0]['id'];
            const pageTitle = data['query']['random'][0]['title'];

            const skipWords = ['competition', 'discography', 'election', 'glossary', 'list', 'season', 'timeline'];
            const includedSkipWords = skipWords.filter(keyword => pageTitle.toLowerCase().includes(keyword))
            if (includedSkipWords.length > 0) {
                console.log("Skipping page because title includes", includedSkipWords[0], "\n", pageTitle);
                return loadWikiPage();
            }

            const skipYears = pageTitle.match(/(19|20)\d{2}/);
            if (skipYears) {
                console.log("Skipping page because title includes", skipYears[0], "\n", pageTitle);
                return loadWikiPage();
            }

            // get full page content as text
            fetch(`https://en.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&pageids=${pageId}&formatversion=2&explaintext=1&exsectionformat=plain&origin=*`)
                .then(response => response.json())
                .then(data => {
                    indicateProgress()

                    const page = data['query']['pages'][0]
                    const pageText = page['extract'];

                    const titleElement = document.getElementById('page-title');
                    const bodyElement = document.getElementById('page-body');

                    // remove placeholder
                    document.getElementById('page-title').innerHTML = ''

                    processText(pageTitle, titleElement, pageTitle);
                    processText(pageText, bodyElement, pageTitle);
                })
        });
}

function processText(text: string, parentElement: HTMLElement, pageTitle: string) {
    const words = text.replace('&nbsp;', ' ').split(/([\s-])/);
    const titleWords = pageTitle.split(/[\s-]/).map(w => getCleanWord(w));

    for (let i = 0; i < words.length; i++) {
        const wordElement = document.createElement('span');
        wordElement.innerText = words[i];
        wordElement.className = getWordClass(words[i]);

        const cleanWord = getCleanWord(words[i]);
        const show = defaultGuesses.includes(cleanWord) || isNumeric(cleanWord);
        const partOfTitle = titleWords.includes(cleanWord);
        if (show) {
            wordElement.style.color = 'black';
        } else if (partOfTitle) {
            wordElement.style.color = 'gray';
            wordElement.style.backgroundColor = 'gray';
        } else {
            // wordElement.style.color = 'white';
            wordElement.style.color = 'lightgray';
            wordElement.style.backgroundColor = 'lightgray';
        }

        wordElement.addEventListener('click', () => guess(words[i]));  // debug
        parentElement.appendChild(wordElement);

        const spaceElement = document.createElement('span');
        spaceElement.innerText = ' ';
        parentElement.appendChild(spaceElement);
    }
}

function getCleanWord(word: string): string {
    const clean = word.toLowerCase().replace(/[,()-]/, '').replace(/[\'\"\r\n\\.\\:]/, '').replace('&nbsp;', '');
    return clean;
}

function getWordClass(word: string): string {
    return `word-${getCleanWord(word)}`;
}

function isNumeric(word: string): boolean {
    return !isNaN(Number(word));
}

function enterGuess() {
    const inputElement = document.getElementById('guess-input') as HTMLInputElement;
    const guessWord = inputElement.value;
    guess(guessWord);
    inputElement.value = '';
}

function guess(word: string) {
    const wordElements = document.getElementsByClassName(getWordClass(word));
    for (let i = 0; i < wordElements.length; i++) {
        (wordElements[i] as HTMLElement).style.color = 'black';
        (wordElements[i] as HTMLElement).style.backgroundColor = 'white';
    }
    console.log(`Revealed ${wordElements.length} instances of the word "${word}".`);
}
