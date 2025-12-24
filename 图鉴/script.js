const galleryData = [
    {
        title: "NO.1",
        description: "杜鹃",
        image: "image/灌木/杜鹃.jpg",
        detail: "杜鹃花不仅因其艳丽的花朵而广受喜爱，更在生态保护中扮演着重要角色。其发达的根系有效防止水土流失，固沙防风，改善空气质量，并在生态修复中表现出色。作为生态系统的关键一员，杜鹃花不仅美化环境，还为生物多样性和环境稳定做出重要贡献。"
    },
    {
        title: "NO.2",
        description: "枸杞",
        image: "image/灌木/枸杞.jpg",
        detail: "不仅因其丰富的营养价值而被广泛食用，更在生态保护中具有重要作用。它的根系发达，能够有效防止水土流失，适应性强，可在贫瘠和沙质土壤中生长，起到固沙防风的作用。枸杞还改善土壤结构，促进生态恢复，为生物多样性提供支持"
    },
    {
        title: "NO.3",
        description: "黄刺梅",
        image: "image/灌木/黄刺梅.jpg",
        detail: "它具有耐旱、抗风沙的特性，能在贫瘠的土壤中生长，帮助防止水土流失和固定沙土。黄刺梅的根系发达，能改良土壤结构，促进土壤恢复，同时为周围生态系统提供栖息地和食物来源"
    },
    {
        title: "NO.4",
        description: "黄杨",
        image: "image/灌木/黄杨.jpeg",
        detail: "黄杨耐寒耐旱，适应性强，能在贫瘠的土壤中生长，有助于防止水土流失和保持土壤稳定。其茂密的枝叶提供良好的防风效果，并且为小型动物提供栖息地和庇护"
    },
    {
        title: "NO.5",
        description: "金银花",
        image: "image/灌木/金银花.jpeg",
        detail: "金银花适应性强，耐旱耐寒，其根系发达，有效防止水土流失，特别适合在坡地和荒地种植。它的藤蔓生长方式可以覆盖地表，减少风蚀和水蚀。金银花还能够改善土壤结构，促进生态恢复，同时其花朵吸引昆虫，有助于维持和促进生物多样性"
    },
    {
        title: "NO.6",
        description: "连翘",
        image: "image/灌木/连翘.jpg",
        detail: "连翘适应性强，耐旱耐贫瘠，根系发达，能有效防止水土流失，特别适合在坡地和荒地种植。它的枝叶茂密，可以减少风蚀和水蚀，对土壤起到保护作用。此外，连翘花期长，其花朵吸引蜜蜂等传粉昆虫，促进生物多样性，是生态修复和环境保护中的重要植物。"
    },
    {
        title: "NO.7",
        description: "迎春",
        image: "image/灌木/迎春.jpeg",
        detail: "迎春适应性强，耐寒耐旱，能够在贫瘠的土壤中茁壮生长。其发达的根系有效防止水土流失，尤其适合在坡地和荒地种植，起到固土护坡的作用。迎春的茂密枝叶可以减少风蚀和水蚀，改善土壤结构，同时其花朵吸引昆虫，促进生态系统的生物多样性"
    },
    {
        title: "NO.8",
        description: "羊柴",
        image: "image/灌木/羊柴.jpg",
        detail: "不仅因其适应性强而在干旱和半干旱地区广泛种植，还在生态保护中发挥着重要作用。羊柴具有耐旱、耐寒、抗风沙的特性，能在贫瘠和沙质土壤中生长，其深根系有效地防止水土流失，固定沙土。它的茂密枝叶提供良好的防风效果，减少风蚀，改善土壤结构。此外，羊柴还能为动物提供栖息地和食物"
    },
    {
        title: "NO.9",
        description: "沙蒿",
        image: "image/灌木/沙蒿.jpeg",
        detail: "作为一种耐旱抗寒的草本植物，在生态保护中扮演着重要角色。它主要生长于荒漠、沙地和半干旱地区，具有很强的抗逆性。沙蒿的根系发达，能够深入土壤，稳固土壤结构，防止沙漠化和水土流失的发生。其茂密的枝叶也能够有效阻挡风沙，减缓沙漠扩张的速度。"
    },
    {
        title: "NO.10",
        description: "沙冬青",
        image: "image/灌木/沙冬青.jpg",
        detail: "它具有耐旱、耐盐、抗风沙的特性，适应性强，能够在贫瘠和沙质土壤中生长。沙冬青的根系深入土壤，有助于稳定土壤结构，减少水土流失和土壤侵蚀的发生。其茂密的枝叶可以有效阻挡风沙，减缓沙漠化的进程，改善土壤质地。"
    },
    {
        title: "NO.11",
        description: "榆叶梅",
        image: "image/灌木/榆叶梅.jpeg",
        detail: "榆叶梅喜欢生长在酸性土壤的阴凉环境中，其根系发达，有助于固定土壤，减少水土流失。榆叶梅的茂密枝叶提供了良好的栖息地和遮荫效果，为小型动物提供了庇护所。此外，榆叶梅的花朵也吸引了蜜蜂等传粉昆虫，有利于促进植物繁殖和生态平衡。"
    },
    {
        title: "NO.12",
        description: "唐古特白刺",
        image: "image/灌木/唐古特白刺.jpeg",
        detail: "其根系深入土壤，有助于稳定土壤结构，减少水土流失和土壤侵蚀的发生。唐古特白刺的茂密枝叶可以有效阻挡风沙，减缓沙漠化的进程，改善土壤质地。此外，唐古特白刺还能够为野生动物提供栖息地和食物，促进生态平衡和生物多样性。"
    },
    {
        title: "NO.13",
        description: "小檗",
        image: "image/灌木/小檗.jpeg",
        detail: "其根系发达，有助于固定土壤，减少水土流失和土壤侵蚀的发生。小檗的茂密枝叶可以提供良好的防风效果，减缓风蚀和水蚀的速度，保护土壤资源。此外，小檗还能够为野生动物提供栖息地和食物，促进生态平衡和生物多样性。由于其适应性强、生长快速，小檗在生态修复、水土保持以及环境保护中具有重要地位"
    },
    {
        title: "NO.14",
        description: "小叶锦鸡儿",
        image: "image/灌木/小叶锦鸡儿.jpg",
        detail: "良好的防风效果，减缓风蚀和水蚀的速度，保护土壤资源。此外，小叶锦鸡儿的果实为野生动物提供重要的食物来源，同时也吸引了鸟类等野生动物，促进了生态平衡和生物多样性。。"
    },
    {
        title: "NO.15",
        description: "龙舌兰",
        image: "image/灌木/龙舌兰.jpeg",
        detail: "其深根系统有助于固定土壤，减少水土流失和土壤侵蚀。龙舌兰的叶片厚实，表面覆盖有一层蜡质物质，能够减少水分蒸发，有助于节水和保持土壤湿度。此外，龙舌兰的花朵能够吸引传粉昆虫，促进植物繁殖和生态平衡。虽然龙舌兰主要用于装饰和园艺，但在一些干旱地区，它也被用作生态修复和水土保持的植物之一。"
    },
    {
        title: "NO.16",
        description: "峨眉耳蕨",
        image: "image/蕨类植物+草本/峨眉耳蕨.png",
        detail: "又称为蕨类植物，通常生长在湿润的山地环境中，对生态环境具有一定的作用。其茂密的叶片可以起到保护土壤的作用，减少水土流失和土壤侵蚀。峨眉耳蕨的生长也为生态系统提供了一定的稳定性，为其他植物和生物提供了栖息地。"
    },
    {
        title: "NO.17",
        description: "黑桫椤",
        image: "image/蕨类植物+草本/黑桫椤.png",
        detail: "其树皮富含纤维，可用于制作纸张和编织材料，有利于保护森林资源。黑桫椤的茂密树冠可以提供阴凉和栖息地，为野生动物提供庇护和食物来源，促进生物多样性和生态平衡。此外，黑桫椤的叶片富含营养物质，可以被分解成有机肥料，有助于改善土壤质地和促进植物生长。"
    },
    {
        title: "NO.18",
        description: "蕨菜",
        image: "image/蕨类植物+草本/蕨菜.png",
        detail: "首先，蕨菜的根系能够稳固土壤，减少水土流失的发生，有助于维护地表的稳定性。其次，蕨菜茂密的叶片能够形成一种天然的覆盖层，有利于保持土壤湿度，减缓水分蒸发，维持地表水分平衡。此外，蕨菜的茎和叶片也为一些野生动物提供了重要的食物来源，促进了生态系统中的食物链平衡"
    },
    {
        title: "NO.19",
        description: "四叶蘋",
        image: "image/蕨类植物+草本/四叶蘋.png",
        detail: "首先，四叶蘋的根系可以稳固水底泥沙，减少水流冲刷，保护湿地生态系统的稳定性。其次，四叶蘋的茂密叶片提供了重要的栖息地和遮荫效果，为水中生物提供了庇护所和食物来源，促进了水生生物的多样性和繁荣。同时，四叶蘋也能吸收水中的营养物质，起到水质净化的作用，维持水体的清洁和透明度。"
    },
    {
        title: "NO.20",
        description: "铁线蕨",
        image: "image/蕨类植物+草本/铁线蕨.png",
        detail: "首先，铁线蕨的根系能够稳固土壤，减少水土流失和土壤侵蚀，有助于维护地表的稳定性。其次，铁线蕨的茂密叶片形成了一种天然的覆盖层，能够保持土壤湿度，减缓水分蒸发，维持地表水分平衡，同时也为土壤微生物提供了适宜的生长环境。此外，铁线蕨的茎和叶片也为一些野生动物提供了重要的栖息地和食物来源。"
    },
    {
        title: "No.21",
        description: "玉龙蕨",
        image: "image/蕨类植物+草本/玉龙蕨.png",
        detail: "是一种水生植物，主要生长在溪流、湖泊和湿地等水域环境中。它对水生生态环境有着积极的影响。首先，玉龙蕨的根系能够稳固水底泥沙，减少水流冲刷，有助于保护水域生态系统的稳定性。其次，玉龙蕨的茂密叶片提供了重要的栖息地和遮荫效果，为水中生物提供了庇护所和食物来源，促进了水生生物的多样性和繁荣。同时，玉龙蕨的生长还能吸收水中的营养物质，起到水质净化的作用，维持水体的清洁和透明度。"
    },
    {
        title: "No.22",
        description: "侧柏",
        image: "image/树木/侧柏.jpeg",
        detail: "首先，侧柏的根系能够深入土壤，有助于固定土壤，减少水土流失和土壤侵蚀。其次，侧柏的茂密枝叶提供了重要的栖息地和遮荫效果，为野生动物提供了庇护所，促进了生态平衡和生物多样性。同时，侧柏还具有抗风抗寒的特性，能够在恶劣的环境下生存，对维护生态系统的稳定性起到一定的作用。此外，侧柏的果实为一些野生动物提供了重要的食物来源，也有助于维持生态平衡。"
    },
    {
        title: "No.23",
        description: "茶树",
        image: "image/树木/茶树.jpeg",
        detail: "首先，茶树的根系能够稳固土壤，减少水土流失和土壤侵蚀，有助于维护土壤的稳定性和健康。其次，茶树的茂密枝叶为一些野生动物提供了重要的栖息地和遮荫效果，促进了生态平衡和生物多样性。同时，茶树的生长还能吸收大量二氧化碳，释放氧气，有利于改善空气质量和环境气候。此外，茶树的叶片富含丰富的茶多酚和维生素，具有抗氧化、抗菌等功能，对人体健康有益。"
    },
    {
        title: "No.24",
        description: "刺槐",
        image: "image/树木/刺槐.jpg",
        detail: "首先，它的根系深入土壤，有助于固定土壤，减少水土流失和土壤侵蚀。其次，刺槐的茂密树冠提供了重要的栖息地和遮荫效果，为野生动物提供了庇护所和食物来源，促进了生态平衡和生物多样性。此外，刺槐的生长速度快，能够在短时间内形成林带，改善土地环境，提高土壤肥力，防治水土流失，有利于生态环境的改善和保护。因此，刺槐在生态保护、水土保持和绿化环境中具有重要的意义，是生态系统中不可或缺的一部分"
    },
    {
        title: "No.25",
        description: "怪柳",
        image: "image/树木/怪柳.jpeg",
        detail: "首先，怪柳的根系发达，能够深入土壤，稳固土壤结构，减少水土流失和土壤侵蚀的发生。其次，怪柳的茂密枝叶提供了良好的栖息地和遮荫效果，为一些野生动物提供了庇护所和食物来源，有利于维持生态平衡和生物多样性。此外，怪柳还具有较强的抗逆性和生长力，适应性强，能够在不适宜生长条件下生存，对改善环境、绿化美化城市起到一定的作用"
    },
    {
        title: "No.26",
        description: "红杉",
        image: "image/树木/红杉.jpg",
        detail: "首先，其高大的树冠和茂密的枝叶为野生动物提供了丰富的栖息地和食物来源，促进了生态平衡和生物多样性。其次，红杉的根系发达，能够稳固土壤，减少水土流失和土壤侵蚀，有助于维护地表的稳定性。此外，红杉的生长速度快，能够吸收大量的二氧化碳，释放氧气，有利于改善空气质量和环境气候。同时，红杉的木材质地坚硬耐用，被广泛用于建筑、家具和造船等领域。。"
    },
    {
        title: "No.27",
        description: "红树林",
        image: "image/树木/红树林.jpeg",
        detail: "首先，红树林的盐生植物能够适应高盐度的海水环境，稳固海岸线，减少风浪侵蚀，保护海岸线和河口地区的生态环境。其次，红树林的茂密树冠和树根系统为海洋生物提供了重要的栖息地和繁衍场所，丰富了海洋生物的种类和数量，促进了海洋生态系统的平衡和稳定。同时，红树林的生物多样性丰富，为许多珍稀濒危物种提供了栖息地和保护地。此外，红树林还能够吸收二氧化碳，净化海水，维护海洋生态平衡和气候稳定。因此，红树林被认为是生态系统中非常重要的生态类型之一，"
    },
    {
        title: "No.28",
        description: "胡杨",
        image: "image/树木/胡杨.jpeg",
        detail: "胡杨是生态系统中的关键植物，对于荒漠化防治、维护生态平衡有着重要作用。首先，胡杨的深层根系可以深入地下水层，吸取地下水分，防止土壤干旱，减少土壤侵蚀，有利于防止荒漠化的发生。其次，胡杨的树干和树皮具有很强的耐盐碱能力，能够适应盐碱地区的环境，防止土壤盐碱化。此外，胡杨还能够固定沙丘，稳定沙漠环境，减少沙尘暴的发生，改善当地气候环境。同时，胡杨的枝叶提供了良好的栖息地和遮荫，为荒漠地区的野生动植物提供了重要的生存条件。"
    },
    {
        title: "No.29",
        description: "雪松",
        image: "image/树木/雪松.jpeg",
        detail: "首先，雪松的茂密枝叶和深厚树根有助于稳固土壤，减少水土流失和土壤侵蚀，有利于维护地表的稳定性。其次，雪松的树冠为野生动物提供了重要的栖息地和食物来源，促进了生态平衡和生物多样性。同时，雪松的生长还能够吸收大量的二氧化碳，释放氧气，有利于改善空气质量和环境气候。此外，雪松木材质地坚硬耐用，被广泛用于建筑、家具和工艺品制作等领域。"
    },
    {
        title: "No.30",
        description: "马尾松",
        image: "image/树木/马尾松.jpeg",
        detail: "首先，马尾松的树干和根系能够固定土壤，防止水土流失和土壤侵蚀，有助于维持地表的稳定性。其次，马尾松的茂密树冠为野生动物提供了重要的栖息地和遮荫效果，促进了生态平衡和生物多样性。同时，马尾松对空气和水质的净化能力较强，能够吸收大量的二氧化碳，释放氧气，有利于改善环境气候和空气质量。此外，马尾松的木材质地坚硬耐用，被广泛用于建筑、家具和造纸等方面。"
    },
    {
        title: "No.31",
        description: "木荷",
        image: "image/树木/木荷.jpeg",
        detail: "首先，木荷的大型叶片能够有效地阻挡雨水，减少水土流失，保护土壤，维持地表的稳定性。其次，木荷的树干和根系有助于固定土壤，防止土壤侵蚀，改善土地的肥力和质地。同时，木荷在热带雨林中形成的庞大树冠为野生动物提供了重要的栖息地和食物来源，促进了生态平衡和生物多样性。此外，木荷的果实和花朵也是一些动物的重要食物来源，有助于维持生态系统中的食物链平衡。"
    },
    {
        title: "No.32",
        description: "沙棘",
        image: "image/树木/沙棘.jpeg",
        detail: "首先，沙棘具有较强的耐盐碱能力和耐旱性，适应性强，在荒漠、沙地和盐碱地等恶劣环境下生长，有助于防止土壤退化和沙漠化的发生，改善土地环境。其次，沙棘的树冠为野生动物提供了重要的栖息地和食物来源，促进了生态平衡和生物多样性。同时，沙棘的果实富含维生素C、维生素E、类胡萝卜素等营养成分，对鸟类和小型哺乳动物提供了丰富的食物资源，有助于维持生态系统中的食物链平衡。此外，沙棘的根系还能固定土壤，减少水土流失，保护地表的稳定性。"
    },
    {
        title: "No.33",
        description: "沙枣",
        image: "image/树木/沙枣.jpg",
        detail: "首先，沙枣的根系深入土壤，有助于固定土壤，减少水土流失和土壤侵蚀，维护地表的稳定性。其次，沙枣的树冠为野生动物提供了重要的栖息地和食物来源，促进了生态平衡和生物多样性。同时，沙枣的果实富含多种维生素和矿物质，为鸟类、昆虫和其他野生动物提供了丰富的食物资源，有助于维持生态系统中的食物链平衡。此外，沙枣的生长还能够吸收二氧化碳，释放氧气，有利于改善空气质量和环境气候。"
    },
    {
        title: "No.34",
        description: "杨树",
        image: "image/树木/杨树.jpg",
        detail: "首先，杨树的根系深入土壤，有助于固定土壤，减少水土流失和土壤侵蚀，维持地表的稳定性。其次，杨树的树冠为野生动物提供了重要的栖息地和食物来源，促进了生态平衡和生物多样性。同时，杨树的生长速度较快，能够吸收大量的二氧化碳，释放氧气，有利于改善空气质量和环境气候。此外，杨树的木材质地轻、耐腐蚀，被广泛用于建筑、家具和造纸等方面。"
    },
    {
        title: "No.35",
        description: "云杉",
        image: "image/树木/云杉.jpeg",
        detail: "首先，云杉的茂密枝叶为野生动物提供了重要的栖息地和遮荫效果，促进了生态平衡和生物多样性。其次，云杉的树干和根系能够固定土壤，防止水土流失和土壤侵蚀，有助于维持地表的稳定性。同时，云杉对空气中的有害气体具有吸收作用，能够净化空气，改善环境质量。此外，云杉的木材质地坚硬，耐腐蚀，被广泛用于建筑、家具和造纸等领域。"
    }
];

const gallery = document.getElementById('gallery');
const itemsPerPage =10;
let currentPage = 1;

function renderGalleryPage(page) {
    gallery.innerHTML = '';
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = galleryData.slice(start, end);

    pageItems.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('card');
        
        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.title;
        
        const cardContent = document.createElement('div');
        cardContent.classList.add('card-content');
        
        const cardTitle = document.createElement('h3');
        cardTitle.classList.add('card-title');
        cardTitle.textContent = item.title;
        
        const cardDescription = document.createElement('p');
        cardDescription.classList.add('card-description');
        cardDescription.textContent = item.description;
        
        cardContent.appendChild(cardTitle);
        cardContent.appendChild(cardDescription);
        card.appendChild(img);
        card.appendChild(cardContent);
        gallery.appendChild(card);
        //添加弹窗点击事件
        card.addEventListener('click', () => showPopup(item));
    });
}

document.getElementById('prevButton').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        renderGalleryPage(currentPage);
    }
});

document.getElementById('nextButton').addEventListener('click', () => {
    if (currentPage * itemsPerPage < galleryData.length) {
        currentPage++;
        renderGalleryPage(currentPage);
    }
});
//显示弹窗函数
function showPopup(item) {
    const popup = document.getElementById('popup');
    const popupImage = document.getElementById('popupImage');
    const popupDescription = document.getElementById('popupDescription');
    const popupDetail = document.getElementById('popupDetail');
    const area = document.getElementById('area');


    popupImage.src = item.image;
    popupTitle.textContent = item.title;
    popupDescription.textContent = item.description;
    popupDetail.textContent = item.detail;
    area.textContent = item.area;

    popup.style.display = 'block';
}

//关闭弹窗事件监听
document.getElementById('popupCloseButton').addEventListener('click', () => {
    const popup = document.getElementById('popup');
    popup.style.display = 'none';
});


// 初始渲染
renderGalleryPage(currentPage);


galleryData.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('card');
    
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.title;
    
    const cardContent = document.createElement('div');
    cardContent.classList.add('card-content');
    
    const cardTitle = document.createElement('h3');
    cardTitle.classList.add('card-title');
    cardTitle.textContent = item.title;
    
    const cardDescription = document.createElement('p');
    cardDescription.classList.add('card-description');
    cardDescription.textContent = item.description;

    // const cardDetail = document.createElement('p'); //详细信息
    // cardDetail.classList.add('card-detail'); // 新增的元素
    // cardDetail.textContent = item.detail; // 新增的元素

    // const cardArea = document.createElement('p');
    // cardArea.classList.add('card-area');
    // cardArea.textContent = item.area;
    
    // cardContent.appendChild(cardTitle);
    // cardContent.appendChild(cardDescription);
    // cardContent.appendChild(cardDetail); // 新增的元素
    // card.appendChild(img);
    // card.appendChild(cardContent);
    // gallery.appendChild(card);

});

