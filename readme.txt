=== Unbox Copyright ===
Contributors:      Bridget Wessel
Tags:              block
Tested up to:      7.2
Stable tag:        1.4
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html

== Description ==

Easily add a dynamic copyright line to your WordPress block theme. Simply insert the Copyright block into your footer template part and enter your desired copyright text.

Use the following placeholders to keep your copyright information automatically up to date:

[current year] – Displays the current year and updates automatically each year.
[site title] – Displays your Site Title as defined under Settings → General.
[tag line] – Displays your site's Tagline as defined under Settings → General.

The Site Title and Tagline automatically reflect any changes made to your WordPress settings.

Example:

© [current year] [site title] [tag line]. All rights reserved.

Set it once and never worry about manually updating your copyright information again.

== Installation ==

1. Download the latest release. (See "Releases" in right sidebar of Plugin's GitHub repo. Download the zip file attached to the latest release.)
2. Go to your WordPress site and navigate to Plugins -> Add New.
3. Click "Upload Plugin" and select the zip file you downloaded.
4. Activate the plugin through the 'Plugins' screen in WordPress
5. Add the block where you want your copyright line to appear.
6. Enter your copyright line. Example: © [current year] [site title] [tag line]. All rights reserved.


== Frequently Asked Questions ==

= What are the codes that replace the current year and site title? =

[current year], [site title] [tag line]. 

Example: ©[current year] [site title] [tag line]. All Rights Reserved.


== Changelog ==

= 1.4 = 
* Date: 12/30/2026
* Updated to latest @wordpress/scripts 
* Set up switch from JS render to PHP render.

= 1.3.23 = 
* Date: 12/18/2026
* Removed composer which was not needed and updated Github release to include version and unzip to folder without version and no random strings added.

= 1.3.22 = 
* Date: 11/13/2026
* Got font family, font style, font weight, letter spacing, text transform and decoration settings working.

= 1.3.21 = 
* Date: 11/13/2026
* @wordpress/scripts  ^31.7.0 -> ^37.1.0
* Added [tag line] option

= 1.3.20 = 
* Date: 3/30/2026
* @wordpress/scripts  ^31.1.0  →  ^31.7.0

= 1.3.19 = 
* Date: 12/01/2025
* Updated npm audit to try to get rid of warning

= 1.3.18 = 
* Date: 11/27/2025
* Updated @wordpress/scripts to version 31.1.0
* Tweaked for security

= 1.3.17 = 
* Date: 11/23/2025
* Updated block.json to "apiVersion": 3 so supports upcoming WordPress iframed editor

= 1.3.16 = 
* Date: 3/25/2025
* Updated WordPress Scripts to 3.24.0

= 1.3.15 =
* Date: 9/15/2025
* npm audit fix update, and npx npm-check-updates -u --dep dev

= 1.3.14 =
* Date: 6/26/2025
* Updated @wordpress/scripts, and npx npm-check-updates -u --dep dev

= 1.3.13 =
* Date: 6/25/2025
* Moved Update to separate update plugin

= 1.3.12 =
* Date: 6/25/2025
* Working on separte update plugin

= 1.3.11 =
* Date: 6/3/2025
* Updated security vulnerability in tar-fs npm script

= 1.3.10 =
* Date: 5/2/2025
* Moved label to sidebar block settings so easier to style block in template and can copy example.

= 1.3.9 =
* Date: 4/30/2025
* Added label with shortcodes to add to string so can see example after starting to enter value.

= 1.3.8 =
* Change Date: 2/18/2025
* Got right update checker working.

= 1.3.7 =
* Change Date: 2/18/2025
* Added vendor to plugin files

= 1.3.5 =
* Change Date: 2/17/2025
* Changed version number to 1.3.5 to see if it will auto update from GitHub. Also increased WP and PHP requirements to 6.7.2 and 7.4 respectively.

= 1.3.4 =
* Change Date: 1/31/2025
* Testing increasing version number to 1.3.4 to see if it will auto update from GitHub.

= 1.3.3 =
* Change Date: 1/30/2025
* Testing increasing version number to 1.3.3 to see if it will auto update from GitHub.

= 1.3.2 =
* Change Date: 1/30/2025
* Testing increasing version number to 1.3.2 to see if it will auto update from GitHub.

= 1.3.1 =
* Change Date: 1/30/2025
* Fixed issue where release was not updating automatically from GitHub.

= 1.3 =
* Change Date: 1/30/2025
* Added GitHub Actions to create a release with zip file ready to upload to WordPress site.

= 1.2 =
* Change Date: 1/30/2025
* Added center alignment option to paragraph containing copyright line. 
* Added Auto Update Checker to check for updates, and update plugin automatically from GitHub.

= 1.0 =
* Release
