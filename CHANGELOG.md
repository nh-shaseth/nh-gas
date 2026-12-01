# Changelog

All notable changes to this project will be documented in this file.
Before integrating to GitHub in `v1.0.0` and onward, `main.gs` and `howToUse.html` were versioned separately. They are now versioned together as a single project.

## v1.1.0 (11-30-2026)
### Added
* Update file structure.
* Add necessary documentation and other files to get set up on GitHub.
* Add `appsscript.json` to retain full file structure.

## v1.0.0 (11-30-2026)
### Added
-  Initial commit of files; Migrate code to GitHub to manually control releases and file changes.

## Legacy Versions (Pre-GitHub Integration)

> [!NOTE]
Prior to GitHub migration, changes for `main.gs` and `howToUse.html` were versioned separately. Entries below reflect the original commit notes and file-specific version numbers.

### `main.gs`
* **v1.63.2** - Removed "@DEPRECATED" notes from header docstring and put them into page content within "howToUse.html"
* **v1.63.1** - Added instances of "displayUserCancelledScript()" method in place of where it was manually written in the script. Slightly tweaked a log on setup().
* **v1.63.0** - Added "displayUserCancelledScript()" method.
* **v1.62.1** - Renamed "showToast()" method to "displayToast()" to be more consistent with other file methods
* **v1.62.0 [Started Changelogs]** -  Added "showToast()" method. (Older versions - No changelogs for older versions; started changelogs at v1.63.6 (oops !))
* **v0.1.0** - Got the script to work (most of the time)! Let's go!!

### `howToUse.html`
* **v0.16.12** - Adjust page header to have more of an even gap between the line below the title text and the paragraph text below. Also, made gradient effect slightly more noticeable.
* **v0.16.11** - Slightly tweak gradient effect to look more concise
* **v0.16.10** - Added gradient effect with a `<span>` element below the header so that when page text overflows and needs to be scrolled, it looks like it fades away below the header (this took WAY longer than it should've to figure out....)
* **v0.16.9** - Commented out the old `<h3>` CSS customizations from inside page content element
* **v0.16.8** - Fixed header for pages so that it only shows when in a page, also added the swiping animations to it to make it look cleaner.
* **v0.16.7** - Added "google-sidebar-gray" global color to palette and replaced custom color in header background color with new global color.
* **v0.16.6** - Slight header adjustments to make it look a bit nicer on the page layout
* **v0.16.5** - Updated back button to take up 50% width instead of having a gap to control the width, and updated it slightly to look better on the page
* **v0.16.4** - Removed headers that were in the actual pages and replaced with the new static header that stays at the top of the screen while you scroll through the page text content
* **v0.16.3** - Made some significant changes to the page layout. Added a "header" `<div>` element that stays on the top of the screen (still need to make it only show on a page and not the main menu... oops) and will need to make it so that it reflects the correct title based on what the user selected. Updated the overall look of a page when scrolling through and navigating pages; made it so that back button is now on the bottom of pages and only visible if you scroll to the bottom of the content (given that you need to scroll)
* **v0.16.2** - Put in the "bare-bones" for the asynchronous sidebar detection for putting an arrow in place to let users know to scroll when screen sizes are too small; will be released in future update (gotta focus on back button on this update!)
* **v0.16.1** - Touched up back button with new fancy arrows to make it look WAY better now (whew, thank goodness that worked well)! Took `<div>` element for button out of page elements and put outside again just like the copyright element. Still need to work on padding/button sizing, but honestly it looks pretty good! (although created some sort of left arrow bug on the main menu list item....)
* **v0.16.0** - Added back button arrows! Might want to revert this change, unsure yet. (Try and fix it first?!)
* **v0.15.18** - Adjust page paragraph content from "Introduction" page to "Setup Guide" page.
* **v0.15.17** - Slight adjustments to menu list item element sizing CSS
* **v0.15.16** - Slightly adjusted page content spacing, added different paragraph elements for spaces between paragraphs in page content
* **v0.15.15** - Removed unnecessary junk (comments, weird bits left in that I thought I might keep, etc.)
* **v0.15.14** - Adjusted main menu spacing a bit
* **v0.15.13** - Updated CSS for main menu list items so that the first child in the list does not have the top margin applied to it--this makes it so that the element makes more sense in the context of the elements around it, and it will be easier to adjust the spacing of the elements on the list in the future now. (replaced the top margin on the first child with the top margin on the entire list element now--i.e. I can adjust the entire list element now!)
* **v0.15.12** - Updated page element formatting so that it looks a bit cleaner; Adjusted the elements and moved certain CSS specifications to make it clearer and improve CSS readability/clarity. Added a `<div>` to the main menu title/paragraph.
* **v0.15.11** - Removed the main menu title and replaced it with just the NH logo and then the paragraph element below it; changed main menu paragraph text along with the title removal to try and make the menu more concise and branded; adjusted items accordingly
* **v0.15.10** - Gave page title element "NH blue" color and added border line below; adjusted spacing and line height on page paragraph; adjusted back button spacing and page spacing in general
* **v0.15.9** - Added "@DEPRECATED" notes from "main.gs" into "Introduction" page content; removed it from "main.gs"
* **v0.15.8** - Fixed page back button font which was being overridden by global "button" CSS settings?? Not sure... fixed now!
* **v0.15.7** - Lessened the scaling effect when clicking on and hovering over buttons (main menu list buttons and back button).
* **v0.15.6** - Adjsted main menu to look nicer with NH logo in there. Made the menu list a flex column now, centered the list items and resized them a bit; updated spacing. Could still use some work, but looks a bit nicer now I think.
* **v0.15.5** - Fixed NH image (it was going off the screen) and put the img element into a div element and gave it an id and class.
* **v0.15.4** - Added NH image at top of main menu; removed silly colon that was in title h3 for the LONGEST time... finally.
* **v0.15.3** - Increased main menu paragraph font size to line up with increased main menu list item sizes 
* **v0.15.2** - Increased size and spacing between main menu list items
* **v0.15.1** - Updated formatting slightly to look a bit better
* **v0.15.0** - Formatted page to look a bit cleaner/nicer; moved back button into page element so that it is positioned below the paragraph text in a page; commented out old positioning in case that feels more appropriate later down the line; changed formatting of button slightly--still want to add arrows to back button!
* **v0.14.7** - Updated Description at top of document
* **v0.14.6** - Slightly changed main menu sub-title spacing and increased the size by 1px; slightly increased spacing between main menu list items; moved some comments and removed some unneccessary ones that were labeling colors (which are all now global! Yay!)
* **v0.14.5** - Added the same effect as in v0.14.4, but to the main menu list items now, too.
* **v0.14.4** - Added active:not(:hover) effect to back button so that it is a bit more reactive to the mouse. Now when you are holding down click on the back button but move the mouse away from the button it will react by scaling back to 1.
* **v0.14.3** - Added "slideInRight" animation to author copyright element so that it is not as jarring when it appears after backing out of a page (smooth and steady, now)
* **v0.14.2** - Fix author copyright element so that it doesn't disappear forever after opening the first page (really should've tested that one back in v0.13.15... oops oh well!); logic was messed up in methods--they should've been removing classes like hidden and active but were only adding classes
* **v0.14.1** - Added basic page content to page content instead of having placeholders. Just some (mostly) random gibberish about the sections, but it actually has to do with each section now instead of just saying "Test Page"
* **v0.14.0** - Added global colors in the :root style to create a sort of "template" for any future work on the sidebar; assigned color definitions accordingly. (Now the global colors can be changed to affect different parts of the sidebar in groups rather than individually)
* **v0.13.15** - Add id to "author-copyright" element, as well as make it only visible when main menu shows by incorporating it into the "showPage()" and "goBack()" methods in the reverse way that the back button was added to them
* **v0.13.14** - Changed background color slightly on main menu list items and back button. Updated back button colors and size on highlight/active.
* **v0.13.13** - Increased main menu title and paragraph font size
* **v0.13.12** - Touched up CSS changes from below
* **v0.13.11** - Touched up scaling animations on main menu list item hover and active effects, as well as page back button scaling animations
* **v0.13.10** - Updated hover and active states on main menu list items to create scaling effect in menu similar to back button; moved "fancy-arrows" CSS to below the "sidebar-menu" items (instead of right in the middle of it, cutting the CSS customizations for the sidebar in half...); removed "@todo" comment on one of the transition effects from menu to page
* **v0.13.9** - Adjusted CSS for hover and active states to create a scaling effect on button click and hover
* **v0.13.8** - Added focus CSS to back button and making it look fancier on hover
* **v0.13.7** - Added back button cursor pointer trigger and hover color change effect
* **v0.13.6** - Added "slideInRight" animation to back button to match the page content sliding in so that they both slide in together when a page is opened
* **v0.13.5** - Updated main menu list item spacing (the space between each list item)
* **v0.13.4** - Added a bit more space between the top main menu list item and the title/subtitle text
* **v0.13.3** - Updated back button CSS slightly (put it slightly higher, made the edges less round, slightly smaller...)
* **v0.13.2** - Updated "showPage()" and "goBack()" methods to account for back button and make it dissapear/reappear according to whether or not a page is showing. (included adding "active" button state
* **v0.13.1** - Hid the display of the back button on the main menu.
* **v0.13.0** - Added back button as a separate `<div>` element with a button that is part of the main menu. Will make it so that it goes away when a page is not open, and shows when a page is open. Seemed to me like the easiest way to animate it and make it fancy...
* **v0.12.9** - Updated "showPage()" method to account for new "revisited" class in main menu, so as not to break the menu after the first time using the back button.
* **v0.12.8** - Updated "goBack()" method to add the class "revisited" to main menu after a back button is pushed, making it so that the main menu animation only happens after back buttons are pushed and not when the "How to use" button opens up the sidebar for the first time.
* **v0.12.7** - Moved animation from page CSS to main-view CSS so that it triggers every time the main menu comes into view instead of when a page is hidden.
* **v0.12.6** - Renamed custom "slideOutLeft" keyframe to "slideInLeft" and updated the keyframe so that it actually did what I wanted (come in from left instead of going out right)
* **v0.12.5** - Added custom "slideOutLeft" keyframe to animate the back button on pages when going back to main menu.
* **v0.12.4** - Added pages for the 4 remaining list items, with basic content added to each of them. Also added "onClick()" instances to each of the remaining list items to use "showPage()" to show the new pages.
* **v0.12.3** - Added a custom "slideInRight" keyframe with animation to create smooth transition when displaying page content from clicking on a list element. Can definitely be made smoother and look better (some kind of main menu fade-out before the page displays content?? and then need to work on back button too..)
* **v0.12.2** - Updated sidebar menu to have more padding and more rounding on the edges (that is visible when hovering over the list element)
* **v0.12.1** - Added main menu stylings to begin working on a smooth transition when clicking into a page (have page content slide in from the right; leave sliding left). Added @todo comment to remember where to start working
* **v0.12.0** - "Added menu disappear functionality to ""showPage()"" when clicking on a list item so that only the page content is shown to the user (and the main menu doesn't linger there anymore).
Added a basic back button on the one example page and added another helper method ""goBack()"" to make it so that when the user clicks on the button the page content is hidden and the main menu reappears."
* **v0.11.11** -Small change to comment by color attribute in "author-copywrite" CSS selector
* **v0.11.10** - Lowered fancy arrow ease transition time from 0.25s to 0.2s
* **v0.11.9** - Changed fancy arrow gap from 2px to 4px to make it a bit more evenly spaced.
* **v0.11.8** - NARROWLY avoided losing the entire file with some weird cache corruption glitch or something or other because of naming the file the same as an older file that you then deleted.... (nice going !!)
* **v0.11.7** - Reversed the direction the "fancy arrows" come in from (they were coming in from the left); improve arrow transition effect so that they actually come in in the correct order.
* **v0.11.6 [Started Changelogs]** - Added "fancy arrows" to list element hover in v0.11.0, making them fancier and fancier ; - ) (started changelogs here)
* **v0.11.0** -  Added "fancy arrows" to main menu list element hover.
* **v0.10.0** - Added CSS hover effects to menu list elements.
* **v0.9.0** - Added and formatted copyright and author element at bottom of help sidebar
* **v0.8.0** - Formatted main menu and list elements to look nice and not just like plaintext
* **v0.7.0** - Refactored HTML setup and indenting; added main menu element to contain title, subtitle, and sidebar list items
* **v0.6.0** - Added basic CSS elements to play around with different looks for sidebar help guide "template"; moved script in body from below menu elements to above them (because this made more sense in my head)
* **v0.5.0** - Added actual names to sidebar elements, updated and refined title and subtitle, refined script to actually work the way I intended it to (instead of NOT!)
* **v0.4.0** - Created a single basic page content along with a basic script to allow for clicking on list elements to then display page content (still need to hide menu and improve displaying page content in future releases)
* **v0.3.0** - Added "page content" to go with list items; to be displayed as pages when a list item is clicked on (planned for future releases)
* **v0.2.0** - Added basic elements; title, subtitle, and sidebar list elements (4 randomly named list items)
* **v0.1.0** - Created HTML file; named file; added title and version above html tags


