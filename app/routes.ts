import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [
    index("routes/home.tsx"),

    // Primary navigation
    route("shop", "routes/shop.tsx"),
    route("cart", "routes/cart.tsx"),
    route("login", "routes/login.tsx"),
    route("register", "routes/register.tsx"),
    route("sell", "routes/sell.tsx"),

    // Utility pages (linked from footer on the live site)
    route("stall-list", "routes/stall-list.tsx"),
    route("shopping-mall", "routes/shopping-mall.tsx"),
    route("brand", "routes/brand.tsx"),
    route("new-arrivals", "routes/new-arrivals.tsx"),
    route("best-sellers", "routes/best-sellers.tsx"),
    route("blog", "routes/blog.tsx"),
    route("faq", "routes/faq.tsx"),
    route("how-to-buy", "routes/how-to-buy.tsx"),
    route("shipping-info", "routes/shipping-info.tsx"),
    route("contact", "routes/contact.tsx"),
    route("privacy-policy", "routes/privacy-policy.tsx"),
    route("terms", "routes/terms.tsx"),
    route("return-policy", "routes/return-policy.tsx"),
  ]),
] satisfies RouteConfig;
