var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const defaultGuesses = [
    ['a', 'an', 'it', 'the'], // articles
    ['he', 'her', 'him', 'his', 'its', 'she', 'that', 'their', 'them', 'these', 'they', 'this', 'those', 'whose'], // pronouns
    ['here', 'how', 'now', 'then', 'there', 'who', 'which', 'when', 'where', 'why'], // question words & adverbs
    ['are', 'be', 'become', 'became', 'been', 'can', 'could', 'did', 'does', 'got', 'had', 'has', 'have', 'having', 'is', 'known', 'may', 'might', 'use', 'was', 'went', 'were', 'will', 'would'], // verbs
    ['about', 'after', 'against', 'among', 'around', 'at', 'before', 'by', 'during', 'for', 'from', 'in', 'including', 'into', 'near', 'of', 'on', 'over', 'since', 'than', 'through', 'to', 'under', 'well', 'with', 'within', 'without'], // prepositions
    ['also', 'although', 'and', 'as', 'but', 'however', 'if', 'not', 'or', 'so', 'then'], // conjunctions
    ['day', 'name', 'number', 'place', 'year'], // nouns
    ['always', 'current', 'currently', 'earlier', 'early', 'ever', 'final', 'last', 'late', 'later', 'middle', 'never', 'oldest', 'previously', 'sometimes', 'youngest'], // time/order
    ['all', 'almost', 'any', 'best', 'both', 'each', 'either', 'especially', 'every', 'just', 'less', 'many', 'most', 'much', 'more', 'most', 'neither', 'no', 'none', 'often', 'only', 'other', 'some', 'such', 'very', 'quite'], // quantifiers
    ['big', 'biggest', 'few', 'high', 'highest', 'large', 'largest', 'little', 'long', 'low', 'most', 'short', 'small', 'smallest'], // size/amount
    ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'], // letters
    ['i', 'ii', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'], // numbers (words & roman)
    ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth', 'twentieth'], // ordinals
    ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th', '11th', '12th', '13th', '14th', '15th', '16th', '17th', '18th', '19th', '20th', '21st'], // ordinals (numeric)
    ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'], // months
    ['animal', 'century', 'city', 'country', 'history', 'war'], // common topics
    ['africa', 'african', 'america', 'american', 'asia', 'asian', 'british', 'china', 'chinese', 'europe', 'european', 'france', 'french', 'germany', 'german', 'india', 'indian', 'nation', 'nations', 'russia', 'state', 'states', 'united', 'us', 'world'], // geography
    ['above', 'below', 'down', 'north', 'northern', 'east', 'eastern', 'south', 'southern', 'up', 'west', 'western'] // directions
].flat();
const wikiBaseUri = 'https://en.wikipedia.org/w/api.php?format=json&formatversion=2';
// const defaultCategory = "Wikipedia:Vital articles/Level 4/People"  // for debugging
const defaultCategory = 'Wikipedia:Vital articles/Level 3';
var pagesInCategory = [];
var autoRevealWords = new Set();
var autoRevealInterval = null;
document.addEventListener('DOMContentLoaded', () => {
    const guessInput = document.getElementById('guess-input');
    guessInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            enterGuess();
        }
    });
    toggleGuessMode();
    toggleAutoReveal();
    document.getElementById('new-page-button').style.display = 'none';
    getLinkedPages(defaultCategory).then(pages => {
        pagesInCategory = pages;
        console.log(pages);
        loadRandomPage();
    });
});
function newPage() {
    document.getElementById('page-title').innerHTML = '<span>Loading</span>';
    document.getElementById('page-body').innerHTML = '';
    loadRandomPage();
}
function toggleGuessMode() {
    const checked = document.getElementById('mode-guess').checked;
    document.getElementById('guess').style.display = checked ? 'flex' : 'none';
}
function toggleClickMode() {
    // checked when word is clicked, no need to toggle
}
function toggleAutoReveal() {
    const checked = document.getElementById('mode-auto').checked;
    if (checked) {
        autoRevealInterval = window.setInterval(autoRevealTick, 1000);
    }
    else {
        if (autoRevealInterval !== null) {
            clearInterval(autoRevealInterval);
            autoRevealInterval = null;
        }
    }
}
function autoRevealTick() {
    if (autoRevealWords.size === 0) {
        return;
    }
    const words = Array.from(autoRevealWords);
    const word = words[Math.floor(Math.random() * words.length)];
    guess(word, false);
}
function getLinkedPages(pageWithLinks_1) {
    return __awaiter(this, arguments, void 0, function* (pageWithLinks, plcontinue = '') {
        var uri = `${wikiBaseUri}&action=query&prop=links&titles=${encodeURIComponent(pageWithLinks)}&pllimit=max&origin=*`;
        if (plcontinue) {
            uri = uri + `&plcontinue=${encodeURIComponent(plcontinue)}`;
        }
        return fetch(uri)
            .then(response => response.json())
            .then((data) => __awaiter(this, void 0, void 0, function* () {
            const allLinks = data['query']['pages'][0]['links'];
            // only in namespace 0 (articles)
            const links = allLinks.filter((link) => link['ns'] === 0).map((link) => link['title']);
            if (data['continue']) {
                const nextPlcontinue = data['continue']['plcontinue'];
                const nextLinks = yield getLinkedPages(pageWithLinks, nextPlcontinue);
                const allLinks = links.concat(nextLinks);
                return allLinks;
            }
            return links;
        }));
    });
}
function loadRandomPage() {
    return __awaiter(this, void 0, void 0, function* () {
        document.getElementById('new-page-button').style.display = 'none';
        const pickedTitle = pagesInCategory[Math.floor(Math.random() * pagesInCategory.length)];
        const uri = `${wikiBaseUri}&action=query&prop=extracts&titles=${encodeURIComponent(pickedTitle)}&explaintext=1&exsectionformat=plain&origin=*`;
        // get full page content as text
        fetch(uri)
            .then(response => response.json())
            .then(data => {
            const page = data['query']['pages'][0];
            const pageText = page['extract'];
            const titleElement = document.getElementById('page-title');
            const bodyElement = document.getElementById('page-body');
            // remove placeholder
            document.getElementById('page-title').innerHTML = '';
            autoRevealWords = new Set();
            processText(pickedTitle, titleElement, pickedTitle, false);
            processText(pageText, bodyElement, pickedTitle, true);
            document.getElementById('new-page-button').style.display = 'block';
        });
    });
}
function processText(text, parentElement, pageTitle, autoReveal) {
    const words = text.replace('&nbsp;', ' ').split(/([\s\.\!\?-])/);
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
        }
        else if (partOfTitle) {
            wordElement.style.color = 'gray';
            wordElement.style.backgroundColor = 'gray';
        }
        else {
            // wordElement.style.color = 'white';
            wordElement.style.color = 'lightgray';
            wordElement.style.backgroundColor = 'lightgray';
            if (autoReveal) {
                autoRevealWords.add(cleanWord);
            }
            else {
                console.error("Not auto-revealing " + cleanWord);
            }
        }
        wordElement.addEventListener('click', () => {
            if (document.getElementById('mode-click').checked) {
                guess(words[i], false);
            }
        });
        parentElement.appendChild(wordElement);
        const spaceElement = document.createElement('span');
        spaceElement.innerText = ' ';
        parentElement.appendChild(spaceElement);
    }
}
function getCleanWord(word) {
    const clean = word.toLowerCase().replace('&nbsp;', '').replace(/[^\p{L}\p{N}]/gu, '');
    return clean;
}
function getWordClass(word) {
    return `word-${getCleanWord(word)}`;
}
function isNumeric(word) {
    return !isNaN(Number(word));
}
function enterGuess() {
    const inputElement = document.getElementById('guess-input');
    const guessWord = inputElement.value;
    guess(guessWord, true);
    inputElement.value = '';
}
function guess(word, scrollToFirst = true) {
    const cleanWord = getCleanWord(word);
    autoRevealWords.delete(cleanWord);
    const wordElements = document.getElementsByClassName(getWordClass(word));
    for (let i = 0; i < wordElements.length; i++) {
        if (i === 0 && scrollToFirst) {
            // scroll to element
            wordElements[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        wordElements[i].style.color = 'black';
        wordElements[i].style.backgroundColor = 'white';
    }
    console.log(`Revealed ${wordElements.length} instances of the word "${word}"`);
}
