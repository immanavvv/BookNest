
// BOOKNEST JAVASCRIPT


// 1. BOOK BORROWING FUNCTIONALITY

let borrowButtons = document.querySelectorAll(".borrow-btn");

borrowButtons.forEach(function(button) {

    let bookName = button.getAttribute("data-book");

    let borrowedBooks = JSON.parse(
        localStorage.getItem("borrowedBooks")
    ) || [];

    if (borrowedBooks.includes(bookName)) {
        button.innerText = "Return Book";
    }

    button.addEventListener("click", function() {

        let borrowedBooks = JSON.parse(
            localStorage.getItem("borrowedBooks")
        ) || [];

        if (borrowedBooks.includes(bookName)) {

            borrowedBooks = borrowedBooks.filter(function(book) {
                return book !== bookName;
            });

            button.innerText = "Borrow Book";

            alert("Book returned successfully!");

        } else {

            borrowedBooks.push(bookName);

            button.innerText = "Return Book";

            alert("Book borrowed successfully!");

        }

        localStorage.setItem(
            "borrowedBooks",
            JSON.stringify(borrowedBooks)
        );

    });

});


// 2. BOOK SEARCH FUNCTIONALITY

let searchBook = document.getElementById("searchBook");

if (searchBook) {

    searchBook.addEventListener("input", function() {

        let searchValue = searchBook.value.toLowerCase();

        let books = document.querySelectorAll(".book-card");

        books.forEach(function(book) {

            let title = book.getAttribute("data-title").toLowerCase();

            if (title.includes(searchValue)) {
                book.style.display = "block";
            } else {
                book.style.display = "none";
            }

        });

    });

}


// 3. REGISTRATION FUNCTIONALITY

let registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("fullName").value;

        let email = document.getElementById("email").value;

        let phone = document.getElementById("phone").value;

        let password = document.getElementById("password").value;

        let preference = document.getElementById("preference").value;

        if (!/^\d{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        let user = {
            name: name,
            email: email,
            phone: phone,
            password: password,
            preference: preference
        };

        let users = JSON.parse(
            localStorage.getItem("users")
        ) || [];

        let existingUser = users.find(function(item) {
            return item.email === email;
        });

        if (existingUser) {

            alert("This email is already registered.");

            return;

        }

        users.push(user);

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        alert("Registration successful!");

        registerForm.reset();

        window.location.href = "login.html";

    });

}


// 4. LOGIN FUNCTIONALITY

let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let email = document.getElementById("loginEmail").value;

        let password = document.getElementById("loginPassword").value;

        let users = JSON.parse(
            localStorage.getItem("users")
        ) || [];

        let user = users.find(function(item) {

            return item.email === email && item.password === password;

        });

        if (user) {

            alert("Welcome back, " + user.name + "!");

            localStorage.setItem("currentUser", user.name);

            window.location.href = "index.html";

        } else {

            alert("Invalid email or password!");

        }

    });

}


// 5. BOOK REVIEW FUNCTIONALITY

let reviewForm = document.getElementById("reviewForm");

let reviewList = document.getElementById("reviewList");


if (reviewForm) {

    function displayReviews() {

        let reviews = JSON.parse(
            localStorage.getItem("reviews")
        ) || [];

        reviewList.innerHTML = "";

        reviews.forEach(function(review) {

            let reviewCard = document.createElement("div");

            reviewCard.className = "review-card";

            let name = document.createElement("h3");

            name.textContent = review.name;

            let book = document.createElement("p");

            book.textContent = "Book: " + review.book;

            let rating = document.createElement("p");

            rating.textContent = "Rating: " + "★".repeat(review.rating);

            let comment = document.createElement("p");

            comment.textContent = review.text;

            reviewCard.appendChild(name);

            reviewCard.appendChild(book);

            reviewCard.appendChild(rating);

            reviewCard.appendChild(comment);

            reviewList.appendChild(reviewCard);

        });

    }


    reviewForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("reviewName").value;

        let book = document.getElementById("reviewBook").value;

        let rating = document.getElementById("rating").value;

        let text = document.getElementById("reviewText").value;

        let reviews = JSON.parse(
            localStorage.getItem("reviews")
        ) || [];

        let newReview = {
            name: name,
            book: book,
            rating: rating,
            text: text
        };

        reviews.push(newReview);

        localStorage.setItem(
            "reviews",
            JSON.stringify(reviews)
        );

        alert("Your review has been submitted!");

        reviewForm.reset();

        displayReviews();

    });


    displayReviews();

}
