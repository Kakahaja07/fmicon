# Payment logos

fmicon has 39 full-colour logos of payment methods, like Visa, Mastercard, PayPal and Apple Pay, made for checkout pages. Each one is a card-shaped badge with its own colours, in three sizes. You can see and copy them all at [fmicon.dev/icons/payments](https://fmicon.dev/icons/payments).

The payment logos are separate from the icons. They aren't in the npm packages, and they have no styles: `variant`, `color` and `strokeWidth` don't apply. The Brands category of the icons has icon versions of a few of these marks, like `paypal` and `apple`, which do come in every style and colour.

## Sizes

| Size | Width × height | Good for |
|---|---|---|
| `sm` | 34 × 24 | A row of accepted methods under a pay button, or in a footer |
| `md` | 46 × 32 | Most checkout forms. Start with this one |
| `lg` | 58 × 40 | A payment method picker, where each logo is a choice |

## Use one

Each logo is a file at `https://fmicon.dev/payments/<size>/<slug>.svg`. Download it from the payments page and serve it with your site, or link it:

```html
<img src="https://fmicon.dev/payments/md/visa.svg" width="46" height="32" alt="Visa" />
```

A row of accepted methods in React, with the files saved in your site's `public/payments/sm/` folder:

```jsx
const methods = [
  { slug: "visa", name: "Visa" },
  { slug: "mastercard", name: "Mastercard" },
  { slug: "amex", name: "American Express" },
  { slug: "paypal", name: "PayPal" },
];

<ul aria-label="We accept" style={{ display: "flex", gap: 8, listStyle: "none", padding: 0 }}>
  {methods.map(({ slug, name }) => (
    <li key={slug}>
      <img src={`/payments/sm/${slug}.svg`} width={34} height={24} alt={name} />
    </li>
  ))}
</ul>
```

- Give every logo an `alt` with the method's name, since that's how a screen reader user learns which methods you take. When the name is already written next to the logo, use `alt=""` so it isn't read twice.
- Keep the `width` and `height` of the size you use, so the page doesn't jump while the logo loads. To scale a logo yourself, keep its shape: every size is about 1.4 times as wide as it is tall.
- Every logo except Klarna's sits on a white card with a thin light border, so it looks the same on light and dark pages. Klarna's card is its own brand pink.

## Trademarks

Every payment logo is a trademark of its owner. The fmicon MIT licence covers the files, not the marks. Use a logo only to show that you accept that payment method, don't change its colours or shape, and follow the owner's brand rules. Many payment companies publish these rules, and their own logo files, for merchants.

## All logos

| Name | Slug |
|---|---|
| Affirm | `affirm` |
| Alipay | `alipay` |
| Amazon | `amazon` |
| American Express | `amex` |
| Apple Pay | `applepay` |
| Bancontact | `bancontact` |
| Bitcoin | `bitcoin` |
| Bitcoin Cash | `bitcoincash` |
| BitPay | `bitpay` |
| Citadele | `citadele` |
| Diners Club | `dinersclub` |
| Discover | `discover` |
| Elo | `elo` |
| Ethereum | `ethereum` |
| Forbrugsforeningen | `forbrugsforeningen` |
| Giropay | `giropay` |
| Google Pay | `googlepay` |
| iDEAL | `ideal` |
| Interac | `interac` |
| JCB | `jcb` |
| Klarna | `klarna` |
| Litecoin | `litecoin` |
| Maestro | `maestro` |
| Mastercard | `mastercard` |
| Payoneer | `payoneer` |
| PayPal | `paypal` |
| Paysafe | `paysafe` |
| QIWI | `qiwi` |
| SEPA | `sepa` |
| Shop Pay | `shop-pay` |
| Skrill | `skrill` |
| Sofort | `sofort` |
| Stripe | `stripe` |
| UnionPay | `unionpay` |
| Verifone | `verifone` |
| Visa | `visa` |
| WebMoney | `webmoney` |
| WeChat Pay | `wechat` |
| Yandex | `yandex` |
