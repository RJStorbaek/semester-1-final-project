# fullstendig.

A fictional webshop for computer components and peripherals. Created as my final project for Introduksjon til web-utvikling. The website is built using HTML, CSS and JavaScript.

This website is a student project created for educational purposes. It is not an official or affiliated website.

Due to a misunderstanding regarding when development could begin, I had less time available for the planning phase than originally anticipated. As a result, I created a basic Figma wireframe focused on establishing the website's layout, colour palette and visual identity before beginning development.

https://github.com/RJStorbaek/semester-1-final-project
https://rjstorbaek.github.io/semester-1-final-project/

## Features

- Responsive layout
- Product catalogue
- Featured products
- Category filtering
- Product searching and sorting
- Stock indicators and quantity restrictions
- Shopping cart using localStorage
- Simulated checkout

## Sources and credits

The fictional pricing was inspired by Norwegian hardware prices in December 2026, loosely gathered from www.prisjakt.no.
I used ChatGPT to gather prices and descriptions for the products.

ChatGPT was used to solve some problems and introduced me to the following concepts:

- Subgrid - CSS
- URLSearchParams - JS
- findIndex() and splice() - JS
- Number() and dataset - JS, in combination with the HTML data-id attribute. This approach ended up being completely unnecessary.

Both the concepts and their usage are further explained in comments in app.js and in project_documentation.pdf

### Images

Homepage promotional image:
https://pixabay.com/photos/computer-keyboard-apple-electronics-2564367/
StockSnap (https://pixabay.com/users/stocksnap-894430/)
from Pixabay. Used under the Pixabay Content License (https://pixabay.com/service/license-summary/)

I was unable to establish whether manufacturers of the products listed in my project restrict the use of their images. As a result, the colour palette of the website took a hit, as I've used illustrative photographs for the catalogue that don't necessarily depict the exact models listed. They are listed below, under the product name used in the project, regardless of whether the products in the images match.

SVG files used as icons on category buttons on the homepage:
Tabler Icons (https://tabler.io/icons/icon/cpu)
Licensed under the MIT License
https://github.com/tabler/tabler-icons/blob/main/LICENSE

Catalogue images:

- AMD Ryzen 5 9600X
  Photo by Đào Hiếu from Unsplash: https://unsplash.com/photos/a-new-amd-ryzen-processor-sits-on-a-desk-2bJfnIwQvpk?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink

- AMD Ryzen 7 9800X3D
  Photo by Andrey Matveev from Pexels: https://www.pexels.com/photo/close-up-of-amd-ryzen-7-9700x-processor-in-hand-32300577/
- Intel Core Ultra 9 285K
  Photo by Andrey Matveev from Unsplash: https://unsplash.com/photos/intel-core-ultra-processor-box-and-chip-Hy-Ng_rZ14w?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- ASUS TUF RTX 5070 Ti
  Photo by Sergei Starostin from Pexels: https://www.pexels.com/photo/close-up-of-computer-part-6704947/
- MSI RTX 5080 Gaming Trio
  Photo by James Tilden from Unsplash: https://unsplash.com/photos/a-black-graphics-card-with-three-fans-R3IEBw_FoPk?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- ASUS ROG Astral RTX 5090
  Photo by Sergei Starostin from Pexels: https://www.pexels.com/photo/close-up-of-computer-part-6704953/
- Kingston Fury Beast DDR5 32GB
  Photo by Evgeniy Bezkorovayniy from Unsplash: https://unsplash.com/photos/kingston-fury-ram-module-on-motherboard-0QWeRzo5R4g?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- Corsair Vengeance DDR5 64GB
  Photo by sdl sanjaya from Unsplash: https://unsplash.com/photos/a-close-up-of-a-computer-with-many-wires-NckxxTHiF9U?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- G.Skill Trident Z5 RGB DDR5 96GB
  Photo by Andrey Matveev from Unsplash: https://unsplash.com/photos/several-computer-ram-modules-arranged-on-a-wooden-surface-rHTmWcZFbnI?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- Samsung 990 PRO 1TB
  Photo by Aakash Malik from Unsplash: https://unsplash.com/photos/computer-motherboard-with-cpu-cooler-and-ssd-fkbFXR00nic?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- WD Black SN850X 2TB
  Photo by Jonathan Borba: https://www.pexels.com/photo/close-up-of-computer-motherboard-with-cpu-and-ssd-37368171/
- Samsung 9100 PRO 4TB
  Photo by GAMERCOMP.RU from Unsplash: https://unsplash.com/photos/a-close-up-of-a-cd-player-with-headphones-on-yedknVrmNSs?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- ASUS TUF Gaming VG27AQ
  Photo by sdl sanjaya from Unsplash: https://unsplash.com/photos/gaming-computer-setup-in-purple-light-2rQoMZLVXHc?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- Dell UltraSharp U2723QE
  Photo by AltumCode from Unsplash: https://unsplash.com/photos/a-computer-monitor-and-keyboard-ZqeN49AdPKo?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- ASUS ROG Swift PG32UCDM
  Photo by Jack B from Unsplash: https://unsplash.com/photos/black-flat-screen-computer-monitor-turned-on-near-black-computer-keyboard-B10AxHKLvnQ?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- Logitech G Pro X Superlight 2
  Photo by Matthias Haltenhof from Unsplash: https://unsplash.com/photos/black-cordless-computer-mouse-on-black-surface-7UftEf_DxcI?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- Keychron Q1 Max
  Photo by Daniel Maquiling from Unsplash: https://unsplash.com/photos/a-close-up-of-a-keyboard-with-a-red-button-Xz9XaJsEpvg?utm_source=unsplash&utm_medium=referral&utm_content=creditShareLink
- SteelSeries Arctis Nova Pro Wireless
  Photo by Sogi .: https://www.pexels.com/photo/wireless-headset-with-detachable-cable-18441498/

https://www.pexels.com/license/
https://unsplash.com/license

### Fonts

Inter (https://fonts.google.com/specimen/Inter)
https://github.com/rsms/inter/blob/master/LICENSE.txt

#### Note

I was unsure whether the git folder was supposed to be included or not. It is not
mentioned in the delivery format section of the assignment, so I did not go out of my
way to not include it. The anonymity aspect already goes out the window by using a
personal github repository.
