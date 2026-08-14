(() => {
  const STORE = "store.html";

  const SWATCH = {
    Ivory: "#E6E1D4",
    Charcoal: "#2C2C2C",
    White: "#F3F3EF",
    Gray: "#8B8B87",
    Black: "#111111",
    "Dust Blue": "#9AAFC1",
    "Washed Black": "#2A2A2C",
    "Deep Indigo": "#1E2A3A",
    Silver: "metal"
  };

  const PRODUCTS = [
    {
      id: "layered-oversized-shirt",
      num: "01",
      name: "Layered Oversized Shirt",
      nameJa: "レイヤードオーバーサイズシャツ",
      price: "¥12,100",
      colors: "Ivory / Charcoal",
      size: "S / M / L",
      material: "Cotton 78% / Polyester 22%",
      copy: "身頃のレイヤーとドロップショルダーで、一枚でも重ねても輪郭が変わるシャツ。",
      images: [
        { src: "assets/images/09.webp", alt: "Layered Oversized Shirt Charcoal", fit: "contain", kind: "product", color: "Charcoal" },
        { src: "assets/images/06.webp", alt: "Layered Oversized Shirt 男性着用", fit: "cover", kind: "worn", who: "male", color: "Charcoal" },
        { src: "assets/images/07.webp", alt: "Layered Oversized Shirt 女性着用", fit: "cover", kind: "worn", who: "female", color: "Ivory" },
        { src: "assets/images/10.webp", alt: "Layered Oversized Shirt 男性着用", fit: "cover", kind: "worn", who: "male", color: "Charcoal" }
      ]
    },
    {
      id: "double-hem-long-sleeve",
      num: "02",
      name: "Double Hem Long Sleeve Tee",
      nameJa: "ダブルヘムロングスリーブT",
      price: "¥7,700",
      colors: "White / Gray / Black",
      size: "S / M / L",
      material: "Cotton 100%",
      copy: "裾を二重にしたロングスリーブ。歩くたびに、わずかに分かれるラインが出る。",
      images: [
        { src: "assets/images/33.webp", alt: "Double Hem Long Sleeve Tee Gray", fit: "contain", kind: "product", color: "Gray" },
        { src: "assets/images/31.webp", alt: "Double Hem Long Sleeve Tee 男性着用", fit: "cover", kind: "worn", who: "male", color: "White" },
        { src: "assets/images/32.webp", alt: "Double Hem Long Sleeve Tee 女性着用", fit: "cover", kind: "worn", who: "female", color: "Gray" }
      ]
    },
    {
      id: "structured-knit-pullover",
      num: "03",
      name: "Structured Knit Pullover",
      nameJa: "ストラクチャードニット",
      price: "¥13,200",
      colors: "Gray / Black / Dust Blue",
      size: "S / M / L",
      material: "Wool 40% / Acrylic 35% / Polyester 25%",
      copy: "落ちすぎない身幅と、リブの効いたクルーネック。ニットでありながら輪郭を保つ。",
      images: [
        { src: "assets/images/36.webp", alt: "Structured Knit Pullover Dust Blue", fit: "contain", kind: "product", color: "Dust Blue" },
        { src: "assets/images/34.webp", alt: "Structured Knit Pullover 男性着用", fit: "cover", kind: "worn", who: "male", color: "Gray" },
        { src: "assets/images/35.webp", alt: "Structured Knit Pullover 女性着用", fit: "cover", kind: "worn", who: "female", color: "Dust Blue" }
      ]
    },
    {
      id: "mock-neck-jersey-top",
      num: "04",
      name: "Mock Neck Jersey Top",
      nameJa: "モックネックジャージ",
      price: "¥8,800",
      colors: "Ivory / Charcoal / Black",
      size: "S / M / L",
      material: "Cotton 92% / Polyurethane 8%",
      copy: "モックネックのインナー。レイヤードの一番内側で、襟元の輪郭だけを整える。",
      images: [
        { src: "assets/images/39.webp", alt: "Mock Neck Jersey Top Ivory", fit: "contain", kind: "product", color: "Ivory" },
        { src: "assets/images/37.webp", alt: "Mock Neck Jersey Top 男性着用", fit: "cover", kind: "worn", who: "male", color: "Charcoal" },
        { src: "assets/images/38.webp", alt: "Mock Neck Jersey Top 女性着用", fit: "cover", kind: "worn", who: "female", color: "Ivory" }
      ]
    },
    {
      id: "short-utility-blouson",
      num: "05",
      name: "Short Utility Blouson",
      nameJa: "ショートユーティリティブルゾン",
      price: "¥22,000",
      colors: "Charcoal / Black",
      size: "S / M / L",
      material: "Polyester 100%",
      copy: "短めの着丈と、装飾を削ったユーティリティ。パンツのボリュームを邪魔しない。",
      images: [
        { src: "assets/images/42.webp", alt: "Short Utility Blouson Black", fit: "contain", kind: "product", color: "Black" },
        { src: "assets/images/40.webp", alt: "Short Utility Blouson 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/41.webp", alt: "Short Utility Blouson 女性着用", fit: "cover", kind: "worn", who: "female", color: "Charcoal" }
      ]
    },
    {
      id: "minimal-long-coat",
      num: "06",
      name: "Minimal Long Coat",
      nameJa: "ミニマルロングコート",
      price: "¥29,700",
      colors: "Charcoal / Black",
      size: "S / M / L",
      material: "Wool 80% / Polyester 20%",
      copy: "直線的な肩と、裾まで落ちる静かな丈。冬の輪郭を、いちばん外側で決めるコート。",
      images: [
        { src: "assets/images/21.webp", alt: "Minimal Long Coat Black", fit: "contain", kind: "product", color: "Black" },
        { src: "assets/images/24.webp", alt: "Minimal Long Coat Black 背面", fit: "contain", kind: "product", color: "Black", note: "背面" },
        { src: "assets/images/19.webp", alt: "Minimal Long Coat 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/22.webp", alt: "Minimal Long Coat 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/23.webp", alt: "Minimal Long Coat 女性着用", fit: "cover", kind: "worn", who: "female", color: "Black" }
      ]
    },
    {
      id: "wide-curve-trousers",
      num: "07",
      name: "Wide Curve Trousers",
      nameJa: "ワイドカーブトラウザー",
      price: "¥14,300",
      colors: "Black / Dust Blue",
      size: "S / M / L",
      material: "Polyester 68% / Rayon 28% / Polyurethane 4%",
      copy: "腰まわりにゆとりを持たせ、裾に向かって緩やかなカーブを描く。歩いたときのシルエットまで意識した一本。",
      images: [
        { src: "assets/images/14.webp", alt: "Wide Curve Trousers Black", fit: "contain", kind: "product", color: "Black" },
        { src: "assets/images/15.webp", alt: "Wide Curve Trousers Dust Blue", fit: "contain", kind: "product", color: "Dust Blue" },
        { src: "assets/images/16.webp", alt: "Wide Curve Trousers 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/17.webp", alt: "Wide Curve Trousers 女性着用", fit: "cover", kind: "worn", who: "female", color: "Dust Blue" }
      ]
    },
    {
      id: "straight-wide-denim",
      num: "08",
      name: "Straight Wide Denim",
      nameJa: "ストレートワイドデニム",
      price: "¥15,400",
      colors: "Washed Black / Deep Indigo",
      size: "S / M / L",
      material: "Cotton 100%",
      copy: "ストレートでありながら、太さのあるワイドデニム。色落ちは抑え、輪郭を優先している。",
      images: [
        { src: "assets/images/45.webp", alt: "Straight Wide Denim Deep Indigo", fit: "contain", kind: "product", color: "Deep Indigo" },
        { src: "assets/images/43.webp", alt: "Straight Wide Denim 男性着用", fit: "cover", kind: "worn", who: "male", color: "Deep Indigo" },
        { src: "assets/images/44.webp", alt: "Straight Wide Denim 女性着用", fit: "cover", kind: "worn", who: "female", color: "Deep Indigo" }
      ]
    },
    {
      id: "layered-wrap-pants",
      num: "09",
      name: "Layered Wrap Pants",
      nameJa: "レイヤードラップパンツ",
      price: "¥16,500",
      colors: "Charcoal / Black",
      size: "S / M / L",
      material: "Polyester 65% / Rayon 30% / Polyurethane 5%",
      copy: "巻き込みのレイヤーで、歩いたときにだけ現れる重なり。パンツでありながらドレープを持つ。",
      images: [
        { src: "assets/images/48.webp", alt: "Layered Wrap Pants Black", fit: "contain", kind: "product", color: "Black" },
        { src: "assets/images/46.webp", alt: "Layered Wrap Pants 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/47.webp", alt: "Layered Wrap Pants 女性着用", fit: "cover", kind: "worn", who: "female", color: "Black" }
      ]
    },
    {
      id: "soft-pleat-trousers",
      num: "10",
      name: "Soft Pleat Trousers",
      nameJa: "ソフトプリーツトラウザー",
      price: "¥13,200",
      colors: "Gray / Ivory / Black",
      size: "S / M / L",
      material: "Polyester 70% / Rayon 30%",
      copy: "浅いプリーツで、正面の面だけを静かに動かす。ソフトな落ち感のトラウザー。",
      images: [
        { src: "assets/images/51.webp", alt: "Soft Pleat Trousers Gray", fit: "contain", kind: "product", color: "Gray" },
        { src: "assets/images/50.webp", alt: "Soft Pleat Trousers 男性着用", fit: "cover", kind: "worn", who: "male", color: "Gray" },
        { src: "assets/images/49.webp", alt: "Soft Pleat Trousers 女性着用", fit: "cover", kind: "worn", who: "female", color: "Ivory" }
      ]
    },
    {
      id: "utility-shoulder-bag",
      num: "11",
      name: "Utility Shoulder Bag",
      nameJa: "ユーティリティショルダー",
      price: "¥8,800",
      colors: "Black / Charcoal",
      size: "One size",
      material: "Nylon 100%",
      copy: "ロゴを持たない、箱型のショルダー。横のジップだけが、機能としての線になる。",
      images: [
        { src: "assets/images/30.webp", alt: "Utility Shoulder Bag Black", fit: "contain", kind: "product", color: "Black" },
        { src: "assets/images/27.webp", alt: "Utility Shoulder Bag Black 別アングル", fit: "contain", kind: "product", color: "Black", note: "別アングル" },
        { src: "assets/images/29.webp", alt: "Utility Shoulder Bag 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/26.webp", alt: "Utility Shoulder Bag 女性着用", fit: "cover", kind: "worn", who: "female", color: "Black" }
      ]
    },
    {
      id: "mini-crossbody-bag",
      num: "12",
      name: "Mini Crossbody Bag",
      nameJa: "ミニクロスボディバッグ",
      price: "¥7,700",
      colors: "Black / Dust Blue",
      size: "One size",
      material: "Nylon 100%",
      copy: "小さく、肩に落ちる。服の輪郭を崩さないためのミニバッグ。",
      images: [
        { src: "assets/images/54.webp", alt: "Mini Crossbody Bag Black", fit: "contain", kind: "product", color: "Black" },
        { src: "assets/images/52.webp", alt: "Mini Crossbody Bag 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/53.webp", alt: "Mini Crossbody Bag 女性着用", fit: "cover", kind: "worn", who: "female", color: "Dust Blue" }
      ]
    },
    {
      id: "slim-leather-belt",
      num: "13",
      name: "Slim Leather Belt",
      nameJa: "スリムレザーベルト",
      price: "¥5,500",
      colors: "Black",
      size: "S / M / L",
      material: "Leather 100%",
      copy: "細いレザーに、角を抑えたバックル。ワイドパンツのウエストを、線で留める。",
      images: [
        { src: "assets/images/57.webp", alt: "Slim Leather Belt Black", fit: "contain", kind: "product", color: "Black" },
        { src: "assets/images/55.webp", alt: "Slim Leather Belt 男性着用", fit: "cover", kind: "worn", who: "male", color: "Black" },
        { src: "assets/images/56.webp", alt: "Slim Leather Belt 女性着用", fit: "cover", kind: "worn", who: "female", color: "Black" }
      ]
    },
    {
      id: "metal-curve-necklace",
      num: "14",
      name: "Metal Curve Necklace",
      nameJa: "メタルカーブネックレス",
      price: "¥4,400",
      colors: "Silver",
      size: "One size",
      material: "Brass / Rhodium plating",
      copy: "水平に近いカーブのバー。主張せず、鎖骨のラインだけを少し変える。",
      images: [
        { src: "assets/images/59.webp", alt: "Metal Curve Necklace Silver", fit: "contain", kind: "product", color: "Silver" },
        { src: "assets/images/58.webp", alt: "Metal Curve Necklace 男性着用", fit: "cover", kind: "worn", who: "male", color: "Silver" },
        { src: "assets/images/60.webp", alt: "Metal Curve Necklace 女性着用", fit: "cover", kind: "worn", who: "female", color: "Silver" }
      ]
    }
  ];

  const view = document.querySelector("#product-view");
  if (!view) return;

  const imgEl = view.querySelector("#pv-image");
  const captionEl = view.querySelector("#pv-caption");
  const thumbsEl = view.querySelector("#pv-thumbs");
  const numEl = view.querySelector("#pv-num");
  const jaEl = view.querySelector("#pv-ja");
  const nameEl = view.querySelector("#pv-name");
  const priceEl = view.querySelector("#pv-price");
  const copyEl = view.querySelector("#pv-copy");
  const colorEl = view.querySelector("#pv-color");
  const sizeEl = view.querySelector("#pv-size");
  const materialEl = view.querySelector("#pv-material");
  const storeEl = view.querySelector("#pv-store");
  const closeBtn = view.querySelector(".pv-close");

  let currentId = null;
  let photoIndex = 0;

  const byId = (id) => PRODUCTS.find((item) => item.id === id);

  const photoCaption = (product, photo) => {
    const oneSize = product.size === "One size";
    if (photo.kind === "product") {
      return photo.note
        ? `${photo.color}  /  ${photo.note}`
        : `${photo.color}  /  商品単体`;
    }
    const worn =
      photo.who === "male"
        ? oneSize
          ? "Model 182cm"
          : "Model 182cm  /  Size M"
        : photo.who === "female"
          ? oneSize
            ? "Model 168cm"
            : "Model 168cm  /  Size S"
          : photo.caption || "着用";
    return photo.color ? `${photo.color}  /  ${worn}` : worn;
  };

  const markColor = (photo) => {
    colorEl.querySelectorAll(".pv-swatch").forEach((btn) => {
      btn.setAttribute("aria-current", btn.dataset.color === photo.color ? "true" : "false");
    });
  };

  const setPhoto = (product, index) => {
    photoIndex = (index + product.images.length) % product.images.length;
    const photo = product.images[photoIndex];
    imgEl.src = photo.src;
    imgEl.alt = photo.alt;
    imgEl.style.objectPosition = photo.fit === "contain" ? "center" : "center 12%";
    captionEl.textContent = photoCaption(product, photo);
    thumbsEl.querySelectorAll("button").forEach((btn, i) => {
      btn.setAttribute("aria-current", i === photoIndex ? "true" : "false");
    });
    markColor(photo);
    document.dispatchEvent(
      new CustomEvent("silh:photo-change", {
        detail: {
          src: photo.src,
          alt: photo.alt,
          caption: photoCaption(product, photo),
          many: product.images.length > 1
        }
      })
    );
  };

  const renderThumbs = (product) => {
    thumbsEl.hidden = product.images.length < 2;
    thumbsEl.innerHTML = "";
    product.images.forEach((photo, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pv-thumb";
      btn.setAttribute("aria-label", photoCaption(product, photo));
      btn.innerHTML = `<img src="${photo.src}" alt="">`;
      btn.addEventListener("click", () => setPhoto(product, i));
      thumbsEl.appendChild(btn);
    });
  };

  const renderColors = (product) => {
    colorEl.innerHTML = "";
    product.colors.split(" / ").forEach((name) => {
      const key = name.trim();
      const value = SWATCH[key] || "#888888";
      const pale = key === "Ivory" || key === "White";
      const metal = value === "metal";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pv-swatch";
      btn.dataset.color = key;
      btn.setAttribute("aria-label", `${key}を見る`);
      const chipClass = `pv-chip${pale ? " is-pale" : ""}${metal ? " is-metal" : ""}`;
      const style = metal ? "" : ` style="background:${value}"`;
      btn.innerHTML = `<span class="${chipClass}"${style} aria-hidden="true"></span><span class="pv-swatch-name">${key}</span>`;
      btn.addEventListener("click", () => {
        const current = product.images[photoIndex];
        let index = -1;
        if (current && current.kind === "worn") {
          index = product.images.findIndex(
            (photo) => photo.kind === "worn" && photo.color === key && photo.who === current.who
          );
        }
        if (index < 0) {
          index = product.images.findIndex((photo) => photo.kind === "product" && photo.color === key);
        }
        if (index < 0) {
          index = product.images.findIndex((photo) => photo.color === key);
        }
        if (index >= 0) setPhoto(product, index);
      });
      colorEl.appendChild(btn);
    });
  };

  const fitName = () => {
    nameEl.style.fontSize = "";
    if (window.matchMedia("(max-width: 759px)").matches) return;

    const available = nameEl.parentElement.clientWidth;
    if (!available) return;

    nameEl.style.fontSize = "42px";
    if (nameEl.scrollWidth <= available) return;

    const size = Math.max(16, Math.floor(42 * (available / nameEl.scrollWidth) * 0.98));
    nameEl.style.fontSize = `${size}px`;
  };

  const openProduct = (id, pushHash = true) => {
    const product = byId(id);
    if (!product) return;

    currentId = id;
    numEl.textContent = product.num;
    jaEl.textContent = product.nameJa;
    nameEl.textContent = product.name;
    priceEl.textContent = product.price;
    copyEl.textContent = product.copy;
    renderColors(product);
    sizeEl.textContent = product.size;
    materialEl.textContent = product.material;
    storeEl.hidden = Boolean(document.querySelector(".store-page"));
    if (!storeEl.hidden) storeEl.href = `${STORE}#${id}`;

    renderThumbs(product);
    setPhoto(product, 0);

    view.scrollTop = 0;
    const scrollY = window.scrollY;
    view.classList.add("is-open");
    view.setAttribute("aria-hidden", "false");
    view.inert = false;
    document.body.classList.add("product-open");

    if (pushHash && location.hash !== `#${id}`) {
      history.pushState({ product: id }, "", `#${id}`);
    }

    window.scrollTo(0, scrollY);
    closeBtn.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      view.scrollTop = 0;
      fitName();
    });
  };

  const closeProduct = (clearHash = true) => {
    view.classList.remove("is-open");
    view.setAttribute("aria-hidden", "true");
    view.inert = true;
    document.body.classList.remove("product-open");
    currentId = null;
    if (clearHash && location.hash) {
      history.pushState({}, "", location.pathname + location.search);
    }
  };

  const shiftPhoto = (dir) => {
    const product = byId(currentId);
    if (product && product.images.length > 1) setPhoto(product, photoIndex + dir);
  };

  document.addEventListener("silh:shift-photo", (event) => {
    shiftPhoto(Number(event.detail) || 0);
  });

  view.inert = true;

  document.querySelectorAll("[data-product]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openProduct(link.dataset.product);
    });
  });

  closeBtn.addEventListener("click", () => closeProduct());

  view.addEventListener("click", (event) => {
    if (event.target === view) closeProduct();
  });

  window.addEventListener("resize", () => {
    if (currentId) fitName();
  });

  document.addEventListener("keydown", (event) => {
    if (!view.classList.contains("is-open")) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeProduct();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      shiftPhoto(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      shiftPhoto(-1);
    }
  });

  window.addEventListener("popstate", () => {
    const id = location.hash.replace("#", "");
    if (id && byId(id)) openProduct(id, false);
    else closeProduct(false);
  });

  const initial = location.hash.replace("#", "");
  if (initial && byId(initial)) openProduct(initial, false);
})();
