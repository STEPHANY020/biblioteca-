/* =========================================================
   BIBLIOTECA DE STEPHANY
   SCRIPT.JS
========================================================= */


/* =========================================================
   VARIABLES PRINCIPALES
========================================================= */

let books = [];

let currentBookId = null;

let currentChapterId = null;

let currentImportedFile = null;


/* =========================================================
   ELEMENTOS HTML
========================================================= */

const pages =
    document.querySelectorAll(".page");

const navButtons =
    document.querySelectorAll(".nav-button");

const totalBooks =
    document.getElementById("totalBooks");

const totalChapters =
    document.getElementById("totalChapters");

const totalWords =
    document.getElementById("totalWords");

const recentBooks =
    document.getElementById("recentBooks");

const allBooks =
    document.getElementById("allBooks");

const searchBooks =
    document.getElementById("searchBooks");

const filterGenre =
    document.getElementById("filterGenre");

const bookTitle =
    document.getElementById("bookTitle");

const bookAuthor =
    document.getElementById("bookAuthor");

const bookGenre =
    document.getElementById("bookGenre");

const bookDescription =
    document.getElementById("bookDescription");

const bookQuote =
    document.getElementById("bookQuote");

const createBookButton =
    document.getElementById("createBookButton");

const coverInput =
    document.getElementById("coverInput");

const coverPreview =
    document.getElementById("coverPreview");

const previewTitle =
    document.getElementById("previewTitle");

const bookFile =
    document.getElementById("bookFile");

const importStatus =
    document.getElementById("importStatus");

const bookDetail =
    document.getElementById("bookDetail");

const chapterList =
    document.getElementById("chapterList");

const chapterTitle =
    document.getElementById("chapterTitle");

const chapterEditor =
    document.getElementById("chapterEditor");

const editorWordCount =
    document.getElementById("editorWordCount");

const saveChapter =
    document.getElementById("saveChapter");

const newChapter =
    document.getElementById("newChapter");

const aiResponse =
    document.getElementById("aiResponse");

const themeButton =
    document.getElementById("themeButton");

const toast =
    document.getElementById("toast");

const modal =
    document.getElementById("modal");

const modalBody =
    document.getElementById("modalBody");

const closeModal =
    document.getElementById("closeModal");


/* =========================================================
   INICIO
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadBooks();

        loadTheme();

        renderAllBooks();

        updateStatistics();

        updateRecentBooks();

    }
);


/* =========================================================
   NAVEGACIÓN
========================================================= */

navButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                const page =
                    button.dataset.page;

                showPage(page);

            }
        );

    }
);


function showPage(pageId) {

    pages.forEach(
        page => {

            page.classList.remove(
                "active-page"
            );

        }
    );


    const selectedPage =
        document.getElementById(pageId);


    if (!selectedPage) return;


    selectedPage.classList.add(
        "active-page"
    );


    navButtons.forEach(
        button => {

            button.classList.remove(
                "active"
            );


            if (
                button.dataset.page ===
                pageId
            ) {

                button.classList.add(
                    "active"
                );

            }

        }
    );


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    if (
        pageId === "libraryPage"
    ) {

        renderAllBooks();

    }


    if (
        pageId === "homePage"
    ) {

        updateRecentBooks();

        updateStatistics();

    }

}


/* =========================================================
   BASE DE DATOS LOCAL
========================================================= */

function loadBooks() {

    const saved =
        localStorage.getItem(
            "stephany_library"
        );


    if (!saved) {

        books = [];

        return;

    }


    try {

        books =
            JSON.parse(saved);

    } catch (error) {

        console.error(
            "Error cargando biblioteca:",
            error
        );

        books = [];

    }

}


function saveBooks() {

    localStorage.setItem(
        "stephany_library",
        JSON.stringify(books)
    );

}


/* =========================================================
   CREAR LIBRO
========================================================= */

createBookButton.addEventListener(
    "click",
    createBook
);


function createBook() {

    const title =
        bookTitle.value.trim();

    const author =
        bookAuthor.value.trim();

    const genre =
        bookGenre.value;

    const description =
        bookDescription.value.trim();

    const quote =
        bookQuote.value.trim();


    if (!title) {

        showToast(
            "Escribe el título del libro."
        );

        bookTitle.focus();

        return;

    }


    const newBook = {

        id:
            Date.now(),

        title:
            title,

        author:
            author || "Stephany",

        genre:
            genre,

        description:
            description ||
            "Este libro todavía no tiene una descripción.",

        quote:
            quote ||
            "Cada historia comienza con una primera palabra.",

        cover:
            coverPreview.dataset.image ||
            "",

        imported:
            false,

        fileName:
            "",

        createdAt:
            new Date().toISOString(),

        updatedAt:
            new Date().toISOString(),

        chapters: [

            {

                id:
                    Date.now() + 1,

                title:
                    "Capítulo 1",

                content:
                    ""

            }

        ]

    };


    books.unshift(
        newBook
    );


    saveBooks();


    currentBookId =
        newBook.id;


    resetCreateForm();


    updateStatistics();

    renderAllBooks();

    updateRecentBooks();


    showToast(
        "✨ Tu libro fue creado."
    );


    openBook(
        newBook.id
    );

}


/* =========================================================
   PORTADA
========================================================= */

coverInput.addEventListener(
    "change",
    handleCover
);


function handleCover(event) {

    const file =
        event.target.files[0];


    if (!file) return;


    if (
        !file.type.startsWith("image/")
    ) {

        showToast(
            "Selecciona una imagen válida."
        );

        return;

    }


    const reader =
        new FileReader();


    reader.onload =
        function(event) {

            const image =
                event.target.result;


            coverPreview.style.backgroundImage =
                `url("${image}")`;

            coverPreview.style.backgroundSize =
                "cover";

            coverPreview.style.backgroundPosition =
                "center";


            coverPreview.classList.add(
                "has-image"
            );


            coverPreview.dataset.image =
                image;

        };


    reader.readAsDataURL(
        file
    );

}


/* =========================================================
   PREVISUALIZAR TÍTULO
========================================================= */

bookTitle.addEventListener(
    "input",
    () => {

        previewTitle.textContent =
            bookTitle.value.trim() ||
            "Tu título";

    }
);


/* =========================================================
   REINICIAR FORMULARIO
========================================================= */

function resetCreateForm() {

    bookTitle.value = "";

    bookAuthor.value =
        "Stephany";

    bookGenre.value =
        "novela";

    bookDescription.value = "";

    bookQuote.value = "";

    previewTitle.textContent =
        "Tu título";


    coverPreview.style.backgroundImage =
        "";

    coverPreview.classList.remove(
        "has-image"
    );

    delete coverPreview.dataset.image;

    coverInput.value = "";

}


/* =========================================================
   RENDERIZAR LIBROS
========================================================= */

function renderAllBooks() {

    if (!allBooks) return;


    const search =
        searchBooks
            ? searchBooks.value
                .toLowerCase()
                .trim()
            : "";


    const genre =
        filterGenre
            ? filterGenre.value
            : "all";


    let filtered =
        books.filter(
            book => {

                const matchesSearch =
                    book.title
                        .toLowerCase()
                        .includes(search)
                    ||
                    book.author
                        .toLowerCase()
                        .includes(search);


                const matchesGenre =
                    genre === "all"
                    ||
                    book.genre === genre;


                return (
                    matchesSearch &&
                    matchesGenre
                );

            }
        );


    allBooks.innerHTML = "";


    if (
        filtered.length === 0
    ) {

        allBooks.innerHTML =
            createEmptyLibrary();

        return;

    }


    filtered.forEach(
        book => {

            allBooks.appendChild(
                createBookCard(book)
            );

        }
    );

}


/* =========================================================
   LIBROS RECIENTES
========================================================= */

function updateRecentBooks() {

    if (!recentBooks) return;


    recentBooks.innerHTML = "";


    const recent =
        books.slice(0, 4);


    if (
        recent.length === 0
    ) {

        recentBooks.innerHTML =
            createEmptyLibrary();

        return;

    }


    recent.forEach(
        book => {

            recentBooks.appendChild(
                createBookCard(book)
            );

        }
    );

}


/* =========================================================
   CREAR TARJETA
========================================================= */

function createBookCard(book) {

    const card =
        document.createElement("article");


    card.className =
        "book-card";


    const cover =
        document.createElement("div");


    cover.className =
        "card-cover";


    if (book.cover) {

        const image =
            document.createElement("img");

        image.src =
            book.cover;

        image.alt =
            `Portada de ${book.title}`;

        cover.appendChild(
            image
        );

    }


    const coverText =
        document.createElement("div");


    coverText.className =
        "card-cover-text";


    const coverTitle =
        document.createElement("strong");


    coverTitle.textContent =
        book.title;


    const coverAuthor =
        document.createElement("small");


    coverAuthor.textContent =
        book.author;


    coverText.appendChild(
        coverTitle
    );

    coverText.appendChild(
        coverAuthor
    );


    cover.appendChild(
        coverText
    );


    const information =
        document.createElement("div");


    information.className =
        "book-info";


    const title =
        document.createElement("h4");


    title.textContent =
        book.title;


    const author =
        document.createElement("p");


    author.textContent =
        `Por ${book.author}`;


    const meta =
        document.createElement("div");


    meta.className =
        "book-meta";


    const genre =
        document.createElement("span");


    genre.className =
        "genre";


    genre.textContent =
        formatGenre(book.genre);


    const chapterCount =
        document.createElement("span");


    chapterCount.className =
        "chapter-count";


    chapterCount.textContent =
        `${book.chapters.length} capítulo${
            book.chapters.length === 1
                ? ""
                : "s"
        }`;


    meta.appendChild(
        genre
    );

    meta.appendChild(
        chapterCount
    );


    information.appendChild(
        title
    );

    information.appendChild(
        author
    );

    information.appendChild(
        meta
    );


    card.appendChild(
        cover
    );

    card.appendChild(
        information
    );


    card.addEventListener(
        "click",
        () => {

            openBook(
                book.id
            );

        }
    );


    return card;

}


/* =========================================================
   LIBRERÍA VACÍA
========================================================= */

function createEmptyLibrary() {

    return `
        <div class="empty-library">

            <div class="empty-icon">
                📚
            </div>

            <h3>
                Tu biblioteca está esperando historias
            </h3>

            <p>
                Crea tu primer libro o importa uno
                que ya tengas.
            </p>

            <button
                class="primary-button"
                onclick="showPage('createPage')">

                ✨ Crear mi primer libro

            </button>

        </div>
    `;

}


/* =========================================================
   FORMATO DEL GÉNERO
========================================================= */

function formatGenre(genre) {

    const genres = {

        novela: "Novela",

        romance: "Romance",

        misterio: "Misterio",

        fantasia: "Fantasía",

        drama: "Drama",

        otros: "Otros"

    };


    return genres[genre] ||
        "Otros";

}


/* =========================================================
   ABRIR LIBRO
========================================================= */

function openBook(id) {

    const book =
        books.find(
            item =>
                item.id === id
        );


    if (!book) return;


    currentBookId =
        id;


    renderBookDetail(
        book
    );


    showPage(
        "bookDetailPage"
    );

}


/* =========================================================
   DETALLE DEL LIBRO
========================================================= */

function renderBookDetail(book) {

    const coverHTML =
        book.cover

            ? `
                <img
                    src="${book.cover}"
                    alt="Portada del libro">
              `

            : `
                <div
                    class="card-cover-text"
                    style="
                        width:100%;
                        height:100%;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        flex-direction:column;
                    ">

                    <strong>
                        ${escapeHTML(book.title)}
                    </strong>

                    <small>
                        ${escapeHTML(book.author)}
                    </small>

                </div>
              `;


    const wordCount =
        calculateBookWords(
            book
        );


    bookDetail.innerHTML = `

        <div class="detail-cover">

            ${coverHTML}

        </div>


        <div class="detail-information">

            <span class="detail-label">
                ${formatGenre(book.genre)}
            </span>


            <h2>
                ${escapeHTML(book.title)}
            </h2>


            <div class="detail-author">
                Escrito por
                <strong>
                    ${escapeHTML(book.author)}
                </strong>
            </div>


            <p class="detail-description">

                ${escapeHTML(book.description)}

            </p>


            <div class="quote-box">

                “${escapeHTML(book.quote)}”

            </div>


            <div class="detail-stats">

                <div class="detail-stat">

                    <strong>
                        ${book.chapters.length}
                    </strong>

                    <span>
                        Capítulos
                    </span>

                </div>


                <div class="detail-stat">

                    <strong>
                        ${wordCount}
                    </strong>

                    <span>
                        Palabras
                    </span>

                </div>


                <div class="detail-stat">

                    <strong>
                        ${formatDate(book.createdAt)}
                    </strong>

                    <span>
                        Creado
                    </span>

                </div>

            </div>


            <div class="detail-actions">

                <button
                    class="primary-button"
                    onclick="openEditor(${book.id})">

                    📖 Abrir libro

                </button>


                <button
                    class="secondary-button"
                    onclick="showBookSummary(${book.id})">

                    ✨ Ver referencia

                </button>


                <button
                    class="secondary-button"
                    onclick="deleteBook(${book.id})">

                    🗑️

                </button>

            </div>

        </div>

    `;

}


/* =========================================================
   REFERENCIA DEL LIBRO
========================================================= */

function showBookSummary(id) {

    const book =
        books.find(
            item =>
                item.id === id
        );


    if (!book) return;


    modalBody.innerHTML = `

        <div style="text-align:center">

            <div style="
                font-size:42px;
                margin-bottom:15px;
            ">
                ✨
            </div>


            <span style="
                color:#d8b46a;
                font-size:9px;
                letter-spacing:2px;
            ">
                REFERENCIA DEL LIBRO
            </span>


            <h2 style="
                font-family:Cinzel,serif;
                font-size:28px;
                margin:12px 0;
            ">
                ${escapeHTML(book.title)}
            </h2>


            <p style="
                color:#aaa;
                font-size:12px;
                line-height:1.8;
            ">
                ${escapeHTML(book.description)}
            </p>


            <div style="
                margin-top:20px;
                padding:15px;
                background:rgba(216,180,106,.05);
                border-radius:10px;
                color:#d8b46a;
                font-family:Georgia,serif;
                font-style:italic;
            ">
                “${escapeHTML(book.quote)}”
            </div>


            <div style="
                margin-top:20px;
                color:#aaa;
                font-size:10px;
            ">
                Género:
                ${formatGenre(book.genre)}
                <br><br>
                Autor:
                ${escapeHTML(book.author)}
                <br><br>
                Capítulos:
                ${book.chapters.length}
            </div>

        </div>

    `;


    modal.classList.add(
        "show"
    );

}


/* =========================================================
   EDITOR
========================================================= */

function openEditor(id) {

    const book =
        books.find(
            item =>
                item.id === id
        );


    if (!book) return;


    currentBookId =
        id;


    if (
        book.chapters.length === 0
    ) {

        book.chapters.push({

            id:
                Date.now(),

            title:
                "Capítulo 1",

            content:
                ""

        });

    }


    currentChapterId =
        book.chapters[0].id;


    renderChapterList();


    loadChapter();


    showPage(
        "editorPage"
    );

}


/* =========================================================
   LISTA DE CAPÍTULOS
========================================================= */

function renderChapterList() {

    chapterList.innerHTML = "";


    const book =
        getCurrentBook();


    if (!book) return;


    book.chapters.forEach(
        (chapter, index) => {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "chapter-item";


            if (
                chapter.id ===
                currentChapterId
            ) {

                button.classList.add(
                    "active"
                );

            }


            button.textContent =
                `${index + 1}. ${chapter.title}`;


            button.addEventListener(
                "click",
                () => {

                    saveCurrentChapter();

                    currentChapterId =
                        chapter.id;

                    renderChapterList();

                    loadChapter();

                }
            );


            chapterList.appendChild(
                button
            );

        }
    );

}


/* =========================================================
   CARGAR CAPÍTULO
========================================================= */

function loadChapter() {

    const book =
        getCurrentBook();


    if (!book) return;


    const chapter =
        book.chapters.find(
            item =>
                item.id ===
                currentChapterId
        );


    if (!chapter) return;


    chapterTitle.value =
        chapter.title;


    chapterEditor.value =
        chapter.content;


    updateEditorWordCount();

}


/* =========================================================
   GUARDAR CAPÍTULO
========================================================= */

saveChapter.addEventListener(
    "click",
    () => {

        saveCurrentChapter();

        showToast(
            "💾 Capítulo guardado."
        );

    }
);


function saveCurrentChapter() {

    const book =
        getCurrentBook();


    if (!book) return;


    const chapter =
        book.chapters.find(
            item =>
                item.id ===
                currentChapterId
        );


    if (!chapter) return;


    chapter.title =
        chapterTitle.value.trim() ||
        "Sin título";


    chapter.content =
        chapterEditor.value;


    book.updatedAt =
        new Date().toISOString();


    saveBooks();

    updateStatistics();

}


/* =========================================================
   CREAR CAPÍTULO
========================================================= */

newChapter.addEventListener(
    "click",
    () => {

        saveCurrentChapter();


        const book =
            getCurrentBook();


        if (!book) return;


        const number =
            book.chapters.length + 1;


        const chapter = {

            id:
                Date.now(),

            title:
                `Capítulo ${number}`,

            content:
                ""

        };


        book.chapters.push(
            chapter
        );


        currentChapterId =
            chapter.id;


        saveBooks();


        renderChapterList();

        loadChapter();


        chapterTitle.focus();


        showToast(
            "📖 Nuevo capítulo creado."
        );

    }
);


/* =========================================================
   CONTADOR DE PALABRAS
========================================================= */

chapterEditor.addEventListener(
    "input",
    updateEditorWordCount
);


function updateEditorWordCount() {

    const text =
        chapterEditor.value.trim();


    if (!text) {

        editorWordCount.textContent =
            "0";

        return;

    }


    const words =
        text.split(/\s+/);


    editorWordCount.textContent =
        words.length.toLocaleString(
            "es-ES"
        );

}


/* =========================================================
   INSERTAR TEXTO
========================================================= */

function insertText(before, after) {

    const start =
        chapterEditor.selectionStart;

    const end =
        chapterEditor.selectionEnd;


    const selected =
        chapterEditor.value.substring(
            start,
            end
        );


    const replacement =
        before +
        selected +
        after;


    chapterEditor.setRangeText(
        replacement,
        start,
        end,
        "end"
    );


    chapterEditor.focus();

    updateEditorWordCount();

}


/* =========================================================
   IA DEL LIBRO
========================================================= */

function bookAI(action) {

    const book =
        getCurrentBook();


    if (!book) return;


    const text =
        chapterEditor.value.trim();


    let response = "";


    if (
        action === "idea"
    ) {

        response = `

<h4>💡 Ideas para tu historia</h4>

<p>
Puedes desarrollar una situación donde
el protagonista tenga que enfrentarse a
una decisión importante que cambie el
rumbo de la historia.
</p>

<p>
También podemos crear conflictos,
personajes secundarios, secretos,
giros argumentales y finales.
</p>

`;

    }


    if (
        action === "continue"
    ) {

        response = `

<h4>✍️ Continuación</h4>

<p>
Para continuar correctamente tu historia,
la IA analizará el último fragmento,
identificará los personajes y mantendrá
el tono narrativo.
</p>

<p>
<strong>Fragmento actual:</strong>
</p>

<p>
${escapeHTML(
    text
        ? text.slice(-400)
        : "Todavía no has escrito contenido."
)}
</p>

`;

    }


    if (
        action === "improve"
    ) {

        response = `

<h4>✨ Mejora literaria</h4>

<p>
Puedo ayudarte a mejorar:
</p>

<ul>

<li>Ortografía</li>

<li>Gramática</li>

<li>Diálogos</li>

<li>Descripciones</li>

<li>Ritmo narrativo</li>

<li>Emociones</li>

<li>Coherencia</li>

</ul>

<p>
La conexión con una IA real permitirá
hacer estas modificaciones directamente
sobre tu texto.
</p>

`;

    }


    if (
        action === "summary"
    ) {

        response = `

<h4>📝 Resumen</h4>

<p>
<strong>Libro:</strong>
${escapeHTML(book.title)}
</p>

<p>
<strong>Género:</strong>
${formatGenre(book.genre)}
</p>

<p>
<strong>Capítulos:</strong>
${book.chapters.length}
</p>

<p>
<strong>Sinopsis:</strong>
${escapeHTML(book.description)}
</p>

`;

    }


    if (
        action === "characters"
    ) {

        response = `

<h4>👤 Personajes</h4>

<p>
Para analizar automáticamente los
personajes de tu libro, la IA puede
identificar:
</p>

<ul>

<li>Nombre</li>

<li>Personalidad</li>

<li>Relaciones</li>

<li>Objetivos</li>

<li>Conflictos</li>

<li>Desarrollo</li>

</ul>

<p>
Cuando conectemos una IA real,
podrá analizar el contenido completo
de tu libro.
</p>

`;

    }


    aiResponse.innerHTML =
        response;

}


/* =========================================================
   OBTENER LIBRO ACTUAL
========================================================= */

function getCurrentBook() {

    return books.find(
        book =>
            book.id ===
            currentBookId
    );

}


/* =========================================================
   ESTADÍSTICAS
========================================================= */

function updateStatistics() {

    if (!totalBooks) return;


    const chapters =
        books.reduce(
            (total, book) =>
                total +
                book.chapters.length,
            0
        );


    const words =
        books.reduce(
            (total, book) =>
                total +
                calculateBookWords(book),
            0
        );


    totalBooks.textContent =
        books.length;


    totalChapters.textContent =
        chapters;


    totalWords.textContent =
        words.toLocaleString(
            "es-ES"
        );

}


/* =========================================================
   CONTAR PALABRAS DEL LIBRO
========================================================= */

function calculateBookWords(book) {

    let total = 0;


    book.chapters.forEach(
        chapter => {

            const text =
                chapter.content.trim();


            if (!text) return;


            total +=
                text.split(/\s+/).length;

        }
    );


    return total;

}


/* =========================================================
   BUSCADOR
========================================================= */

if (searchBooks) {

    searchBooks.addEventListener(
        "input",
        renderAllBooks
    );

}


if (filterGenre) {

    filterGenre.addEventListener(
        "change",
        renderAllBooks
    );

}


/* =========================================================
   IMPORTAR ARCHIVO
========================================================= */

bookFile.addEventListener(
    "change",
    handleImport
);


async function handleImport(event) {

    const file =
        event.target.files[0];


    if (!file) return;


    currentImportedFile =
        file;


    const extension =
        file.name
            .split(".")
            .pop()
            .toLowerCase();


    importStatus.innerHTML = `

        <strong>
            📥 Archivo seleccionado
        </strong>

        <br>

        ${escapeHTML(file.name)}

        <br><br>

        <small>
            Preparando información del libro...
        </small>

    `;


    /*
       PDF / DOCX

       Para extraer el contenido real de PDF
       o Word en el navegador se necesitarán
       librerías adicionales.

       Aquí registramos el archivo y creamos
       su ficha en la biblioteca.
    */


    let title =
        file.name
            .replace(/\.[^/.]+$/, "")
            .replace(/[_-]/g, " ");


    title =
        title.charAt(0).toUpperCase() +
        title.slice(1);


    let description =
        "Libro importado a la biblioteca de Stephany.";


    if (
        extension === "txt"
    ) {

        try {

            const content =
                await file.text();


            description =
                generateSimpleDescription(
                    content
                );

        } catch (error) {

            console.error(error);

        }

    }


    const importedBook = {

        id:
            Date.now(),

        title:
            title,

        author:
            "Autor no especificado",

        genre:
            "otros",

        description:
            description,

        quote:
            "Una nueva historia ha llegado a tu biblioteca.",

        cover:
            "",

        imported:
            true,

        fileName:
            file.name,

        fileType:
            extension,

        createdAt:
            new Date().toISOString(),

        updatedAt:
            new Date().toISOString(),

        chapters: [

            {

                id:
                    Date.now() + 1,

                title:
                    "Contenido importado",

                content:
                    extension === "txt"
                        ? await safeReadText(file)
                        : ""

            }

        ]

    };


    books.unshift(
        importedBook
    );


    saveBooks();


    updateStatistics();

    updateRecentBooks();

    renderAllBooks();


    importStatus.innerHTML = `

        <strong>
            ✓ Libro ingresado correctamente
        </strong>

        <br><br>

        <span>
            "${escapeHTML(title)}"
        </span>

        <br><br>

        <button
            class="primary-button"
            onclick="openBook(${importedBook.id})">

            📖 Ver libro

        </button>

    `;


    showToast(
        "📚 Libro ingresado a tu biblioteca."
    );

}


/* =========================================================
   LEER TXT
========================================================= */

async function safeReadText(file) {

    try {

        return await file.text();

    } catch {

        return "";

    }

}


/* =========================================================
   DESCRIPCIÓN SIMPLE
========================================================= */

function generateSimpleDescription(text) {

    if (!text) {

        return "Libro importado a tu biblioteca.";

    }


    const clean =
        text
            .replace(/\s+/g, " ")
            .trim();


    if (
        clean.length <= 300
    ) {

        return clean;

    }


    return (
        clean.substring(0, 300) +
        "..."
    );

}


/* =========================================================
   ELIMINAR LIBRO
========================================================= */

function deleteBook(id) {

    const book =
        books.find(
            item =>
                item.id === id
        );


    if (!book) return;


    const confirmation =
        confirm(
            `¿Quieres eliminar "${book.title}" de tu biblioteca?`
        );


    if (!confirmation) return;


    books =
        books.filter(
            item =>
                item.id !== id
        );


    saveBooks();


    currentBookId = null;

    currentChapterId = null;


    updateStatistics();

    updateRecentBooks();

    renderAllBooks();


    showToast(
        "🗑️ Libro eliminado."
    );


    showPage(
        "libraryPage"
    );

}


/* =========================================================
   FECHA
========================================================= */

function formatDate(date) {

    if (!date) return "-";


    const d =
        new Date(date);


    return d.toLocaleDateString(
        "es-EC",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );

}


/* =========================================================
   MODO CLARO / OSCURO
========================================================= */

themeButton.addEventListener(
    "click",
    toggleTheme
);


function toggleTheme() {

    document.body.classList.toggle(
        "light-mode"
    );


    const light =
        document.body.classList.contains(
            "light-mode"
        );


    localStorage.setItem(
        "stephany_theme",
        light
            ? "light"
            : "dark"
    );


    themeButton.textContent =
        light
            ? "☀️"
            : "🌙";

}


function loadTheme() {

    const theme =
        localStorage.getItem(
            "stephany_theme"
        );


    if (
        theme === "light"
    ) {

        document.body.classList.add(
            "light-mode"
        );

        themeButton.textContent =
            "☀️";

    } else {

        themeButton.textContent =
            "🌙";

    }

}


/* =========================================================
   MODAL
========================================================= */

closeModal.addEventListener(
    "click",
    closeModalWindow
);


modal.addEventListener(
    "click",
    event => {

        if (
            event.target === modal
        ) {

            closeModalWindow();

        }

    }
);


function closeModalWindow() {

    modal.classList.remove(
        "show"
    );

}


/* =========================================================
   NOTIFICACIONES
========================================================= */

function showToast(message) {

    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(
        () => {

            toast.classList.remove(
                "show"
            );

        },
        2500
    );

}


/* =========================================================
   ESCAPAR HTML
========================================================= */

function escapeHTML(text) {

    if (
        text === undefined ||
        text === null
    ) {

        return "";

    }


    const div =
        document.createElement("div");


    div.textContent =
        String(text);


    return div.innerHTML;

}


/* =========================================================
   GUARDADO AUTOMÁTICO DEL EDITOR
========================================================= */

chapterEditor.addEventListener(
    "input",
    () => {

        saveCurrentChapter();

    }
);


chapterTitle.addEventListener(
    "input",
    () => {

        saveCurrentChapter();

    }
);


/* =========================================================
   CTRL + S
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            (event.ctrlKey ||
             event.metaKey) &&
            event.key.toLowerCase() === "s"
        ) {

            event.preventDefault();


            if (
                currentBookId &&
                currentChapterId
            ) {

                saveCurrentChapter();

                showToast(
                    "💾 Guardado."
                );

            }

        }

    }
);


/* =========================================================
   TECLA ESC PARA MODAL
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape"
        ) {

            closeModalWindow();

        }

    }
);


/* =========================================================
   FINAL
========================================================= */

console.log(
    "📚 Biblioteca de Stephany iniciada correctamente."
);