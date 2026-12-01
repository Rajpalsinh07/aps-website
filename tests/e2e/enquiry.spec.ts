import { expect, test } from "@playwright/test";
import { captureWindowOpen, openedUrls, whatsappText } from "./helpers";

test.beforeEach(async ({ page }) => {
  await captureWindowOpen(page);
});

test("quote modal shows validation errors and opens nothing", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Get a Quote" }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect(dialog.getByText("Please enter your name")).toBeVisible();
  // Phone is optional (WhatsApp shows the number) but still validated if given.
  await expect(dialog.getByText("Please enter your phone number")).toHaveCount(0);
  await dialog.getByLabel("Phone number").fill("12345");
  await dialog.getByLabel("Your name").click();
  await expect(dialog.getByText("Enter a valid 10-digit Indian phone number")).toBeVisible();
  expect(await openedUrls(page)).toEqual([]);
});

test("quote from a product page: preselected product and the exact WhatsApp message", async ({
  page,
}) => {
  await page.goto("/products/aps-enterprises/masking-tape/");
  // The product's own button (the header has a general one too).
  await page.getByRole("main").getByRole("button", { name: "Get a Quote" }).first().click();
  const dialog = page.getByRole("dialog");
  // The product picker (with thumbnails) shows the pre-selected product.
  await expect(dialog.getByRole("combobox", { name: /Product/ })).toContainText("APS Masking Tape");
  await dialog.getByLabel("Required quantity").fill("100");
  await dialog.getByLabel("Your name").fill("Customer Name");
  await dialog.getByLabel("Company name").fill("Company Name");
  await dialog.getByLabel("Phone number").fill("9876543210");
  await dialog.getByRole("button", { name: "Continue on WhatsApp" }).click();

  const urls = await openedUrls(page);
  expect(urls).toHaveLength(1);
  expect(urls[0]).toMatch(/^https:\/\/wa\.me\/919724560691\?text=/);
  expect(whatsappText(urls[0]!)).toBe(
    [
      "Hello APS,",
      "",
      "I am interested in the following product:",
      "",
      "Product: APS Masking Tape",
      "Required Quantity: 100 Rolls",
      "Name: Customer Name",
      "Company: Company Name",
      "Phone: +91 98765 43210",
      "",
      "Please share the available product details and quotation.",
    ].join("\n"),
  );
  // Honest hand-off: never claims the enquiry was received.
  await expect(
    dialog.getByRole("heading", { name: "Your WhatsApp message is ready" }),
  ).toBeFocused();
  await expect(dialog).toContainText("We have not received it yet");
  await expect(page.getByText(/thank you|successfully sent|enquiry received/i)).toHaveCount(0);
});

test("double-clicking Continue opens WhatsApp only once", async ({ page }) => {
  await page.goto("/products/aps-enterprises/masking-tape/");
  await page.getByRole("main").getByRole("button", { name: "Get a Quote" }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Your name").fill("Customer Name");
  await dialog.getByLabel("Phone number").fill("9876543210");
  await dialog.getByRole("button", { name: "Continue on WhatsApp" }).dblclick();
  await expect(
    dialog.getByRole("heading", { name: "Your WhatsApp message is ready" }),
  ).toBeVisible();
  expect(await openedUrls(page)).toHaveLength(1);
  // The second click must not have hit the panel's "Open WhatsApp" link.
  expect(page.context().pages()).toHaveLength(1);
});

test("electrical products default the unit to Pieces", async ({ page }) => {
  await page.goto("/products/aps-industries/gang-box/");
  await page.getByRole("main").getByRole("button", { name: "Get a Quote" }).first().click();
  await expect(page.getByRole("dialog").getByLabel("Unit")).toHaveValue("Pieces");
});

test("dealer form builds the dealer message, including Gujarati text", async ({ page }) => {
  await page.goto("/become-a-dealer/");
  const form = page.locator("#dealer-form form");
  await form.getByLabel("Your name").fill("Ramesh Patel");
  await form.getByLabel("Company / shop name").fill("Patel Traders");
  await form.getByLabel("Phone number").fill("98765 43210");
  await form.getByLabel("City").fill("Surat");
  await form.getByLabel("Interested division").selectOption("Both divisions");
  await form.getByLabel("Business type").selectOption("Wholesaler");
  await form.getByLabel("Message").fill("પેકિંગ ટેપ 👍");
  await form.getByRole("button", { name: /Send dealer enquiry/ }).click();
  const text = whatsappText((await openedUrls(page))[0]!);
  expect(text).toContain("I am interested in becoming an APS dealer / distributor.");
  expect(text).toContain("State: Gujarat");
  expect(text).toContain("Interested Division: Both divisions");
  expect(text).toContain("Message: પેકિંગ ટેપ 👍");
});

test("contact form requires a division and a message", async ({ page }) => {
  await page.goto("/contact/");
  const form = page.locator("main form");
  await form.getByRole("button", { name: "Continue on WhatsApp" }).click();
  await expect(form.getByText("Please choose a division")).toBeVisible();
  await expect(form.getByText("Please enter a short message")).toBeVisible();
  await form.getByLabel("Your name").fill("Asha");
  await form.getByLabel("Phone number").fill("9876543210");
  await form.getByLabel("Division").selectOption("APS Industries");
  await form.getByLabel("Message").fill("Need 500 gang boxes");
  await form.getByRole("button", { name: "Continue on WhatsApp" }).click();
  expect(whatsappText((await openedUrls(page))[0]!)).toContain("Division: APS Industries");
});

test("product picker shows thumbnails and the chosen product", async ({ page }) => {
  await page.goto("/contact/");
  // Header button on desktop, top-bar button on phones: whichever is visible.
  await page.locator("button:visible", { hasText: "Get a Quote" }).first().click();
  const picker = page.getByRole("dialog").getByRole("combobox", { name: /Product/ });
  await picker.click();
  const option = page.getByRole("option", { name: "APS Foam Tape" });
  await expect(option.locator("img")).toHaveCount(1);
  await option.click();
  await expect(picker).toContainText("APS Foam Tape");
  await expect(picker.locator("img")).toHaveCount(1);
});
