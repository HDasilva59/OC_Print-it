const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

let currentSlideIndex = 0

const bannerImg = document.querySelector("#banner .banner-img")
const bannerText = document.querySelector("#banner p")
const dotsContainer = document.querySelector("#banner .dots")
const arrowLeft = document.querySelector("#banner .arrow_left")
const arrowRight = document.querySelector("#banner .arrow_right")

const dots = []

const updateBanner = (index) => {
	currentSlideIndex = index

	bannerImg.src = `./assets/images/slideshow/${slides[currentSlideIndex].image}`
	bannerText.innerHTML = slides[currentSlideIndex].tagLine

	dots.forEach((dot, dotIndex) => {
		dot.classList.toggle("dot_selected", dotIndex === currentSlideIndex)
	})
}

const goToNextSlide = () => {
	const nextIndex = (currentSlideIndex + 1) % slides.length
	updateBanner(nextIndex)
}

const goToPreviousSlide = () => {
	const previousIndex = (currentSlideIndex - 1 + slides.length) % slides.length
	updateBanner(previousIndex)
}

slides.forEach((_, index) => {
	const dot = document.createElement("div")
	dot.classList.add("dot")
	if (index === currentSlideIndex) {
		dot.classList.add("dot_selected")
	}

	dot.addEventListener("click", () => {
		updateBanner(index)
	})

	dotsContainer.appendChild(dot)
	dots.push(dot)
})

arrowLeft.addEventListener("click", goToPreviousSlide)
arrowRight.addEventListener("click", goToNextSlide)

updateBanner(currentSlideIndex)
