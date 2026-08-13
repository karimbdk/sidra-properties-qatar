import asyncio
import os
from playwright.async_api import async_playwright

async def main():
    html_path = os.path.abspath("SIDRA_Project_Documentation.html")
    pdf_path = os.path.abspath("SIDRA_Properties_Qatar_Documentation.pdf")
    edge_executable = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
    
    async with async_playwright() as p:
        # Launch with system Edge executable
        browser = await p.chromium.launch(executable_path=edge_executable)
        page = await browser.new_page()
        
        # Open HTML document
        await page.goto(f"file:///{html_path.replace(os.sep, '/')}", wait_until="networkidle")
        
        # Wait a moment for fonts to render
        await page.wait_for_timeout(1000)
        
        # Export high-res PDF
        await page.pdf(
            path=pdf_path,
            format="A4",
            print_background=True,
            margin={"top": "15mm", "bottom": "15mm", "left": "12mm", "right": "12mm"}
        )
        await browser.close()
        print(f"SUCCESS: PDF generated successfully at: {pdf_path}")

if __name__ == "__main__":
    asyncio.run(main())
