var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var defaultGuesses = [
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
document.addEventListener('DOMContentLoaded', function () {
    loadWikiPage();
    var guessInput = document.getElementById('guess-input');
    guessInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            enterGuess();
        }
    });
});
function indicateProgress() {
    document.getElementById('page-title').innerHTML += '.';
}
function loadWikiPage() {
    return __awaiter(this, void 0, void 0, function () {
        var minSize;
        return __generator(this, function (_a) {
            indicateProgress();
            minSize = 150000;
            fetch("https://en.wikipedia.org/w/api.php?action=query&format=json&list=random&formatversion=2&rnnamespace=0&rnfilterredir=nonredirects&rnminsize=".concat(minSize, "&rnlimit=1&origin=*"))
                .then(function (response) { return response.json(); })
                .then(function (data) {
                indicateProgress();
                var pageId = data['query']['random'][0]['id'];
                var pageTitle = data['query']['random'][0]['title'];
                var skipWords = ['competition', 'discography', 'election', 'glossary', 'list', 'season', 'timeline'];
                var includedSkipWords = skipWords.filter(function (keyword) { return pageTitle.toLowerCase().includes(keyword); });
                if (includedSkipWords.length > 0) {
                    console.log("Skipping page because title includes", includedSkipWords[0], "\n", pageTitle);
                    return loadWikiPage();
                }
                var skipYears = pageTitle.match(/(19|20)\d{2}/);
                if (skipYears) {
                    console.log("Skipping page because title includes", skipYears[0], "\n", pageTitle);
                    return loadWikiPage();
                }
                // get full page content as text
                fetch("https://en.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&pageids=".concat(pageId, "&formatversion=2&explaintext=1&exsectionformat=plain&origin=*"))
                    .then(function (response) { return response.json(); })
                    .then(function (data) {
                    indicateProgress();
                    var page = data['query']['pages'][0];
                    var pageText = page['extract'];
                    var titleElement = document.getElementById('page-title');
                    var bodyElement = document.getElementById('page-body');
                    // remove placeholder
                    document.getElementById('page-title').innerHTML = '';
                    processText(pageTitle, titleElement, pageTitle);
                    processText(pageText, bodyElement, pageTitle);
                });
            });
            return [2 /*return*/];
        });
    });
}
function processText(text, parentElement, pageTitle) {
    var words = text.replace('&nbsp;', ' ').split(/([\s-])/);
    var titleWords = pageTitle.split(/[\s-]/).map(function (w) { return getCleanWord(w); });
    var _loop_1 = function (i) {
        var wordElement = document.createElement('span');
        wordElement.innerText = words[i];
        wordElement.className = getWordClass(words[i]);
        var cleanWord = getCleanWord(words[i]);
        var show = defaultGuesses.includes(cleanWord) || isNumeric(cleanWord);
        var partOfTitle = titleWords.includes(cleanWord);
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
        }
        wordElement.addEventListener('click', function () { return guess(words[i]); }); // debug
        parentElement.appendChild(wordElement);
        var spaceElement = document.createElement('span');
        spaceElement.innerText = ' ';
        parentElement.appendChild(spaceElement);
    };
    for (var i = 0; i < words.length; i++) {
        _loop_1(i);
    }
}
function getCleanWord(word) {
    var clean = word.toLowerCase().replace(/[,()-]/, '').replace(/[\'\"\r\n\\.\\:]/, '').replace('&nbsp;', '');
    return clean;
}
function getWordClass(word) {
    return "word-".concat(getCleanWord(word));
}
function isNumeric(word) {
    return !isNaN(Number(word));
}
function enterGuess() {
    var inputElement = document.getElementById('guess-input');
    var guessWord = inputElement.value;
    guess(guessWord);
    inputElement.value = '';
}
function guess(word) {
    var wordElements = document.getElementsByClassName(getWordClass(word));
    for (var i = 0; i < wordElements.length; i++) {
        wordElements[i].style.color = 'black';
        wordElements[i].style.backgroundColor = 'white';
    }
    console.log("Revealed ".concat(wordElements.length, " instances of the word \"").concat(word, "\"."));
}
