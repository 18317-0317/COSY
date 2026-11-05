export type Language = 'en' | 'zh-CN' | 'ms'

export const LANGUAGE_STORAGE_KEY = 'cosy-language'

export const languageOptions: {
  value: Language
  label: string
}[] = [
    { value: 'en', label: 'English' },
    { value: 'zh-CN', label: '简体中文' },
    { value: 'ms', label: 'Bahasa Melayu' },
  ]

const translations = {
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      explore: 'Explore',
      settings: 'Settings',
    },

    home: {
      eyebrow: 'Your space, reimagined',
      title: 'Let’s design',
      titleSecondLine: 'your space.',
      description:
        'Create, explore and visualize an interior that feels like you.',
      createDesign: 'Create New Design',
      startDesigning: 'Start designing',
      inspiredTitle: 'Inspired for You',
      inspiredDescription:
        'Get design recommendations based on your style.',
      openInspired: 'Open Inspired for You',
      exploreFurniture: 'Explore Furniture',
      exploreFurnitureDescription:
        'Discover pieces for every room and style.',
      continueDesigning: 'Continue designing',
      seeAll: 'See all',
    },

    projects: {
      eyebrow: 'Your spaces',
      title: 'My Projects',
      description: 'Return to a room and continue shaping your ideas.',
      createDesign: 'Create a new design',
      savedNotice:
        'Your designs are saved in this browser. Sample projects are shown below your designs.',
      emptyNotice:
        'Create a design to see it here. Sample projects are shown below.',
      gesturePlacement: 'Try Gesture Placement',
      newDesign: 'New design',
      sample: 'Sample · In progress',
      furnitureItem: 'furniture item',
      furnitureItems: 'furniture items',
      viewDetails: 'View project details',
      editProject: 'Edit project',
      deleteProject: 'Delete project',
      tryPlacement: 'Try gesture placement',
      deleteConfirm:
        'Are you sure you want to delete "{name}"? This action cannot be undone.',
    },

    explore: {
      eyebrow: 'Find your pieces',
      title: 'Explore Furniture',
      searchPlaceholder: 'Search furniture, style or room',
      item: 'item',
      items: 'items',
      found: 'found',
      clearFilters: 'Clear filters',
      matchingFurniture: 'Matching furniture',
      noMatches: 'No furniture matches these filters yet.',
      tryAnother: 'Try another room, style, or search term.',
      shopByRoom: 'Shop by room',
      exploreByStyle: 'Explore by style',
      furnitureCategories: 'Furniture Categories',
      popularFurniture: 'Popular furniture',
      back: 'Back',
      viewAll: 'View all',
      categoryIntro:
        'Browse furniture by type to find pieces for your space.',
      furnitureDetails: 'Furniture details',
      suitableRooms: 'Suitable rooms',
      styles: 'Styles',
      closeDetails: 'Close furniture details',
      backToExplore: 'Back to Explore',
    },

    settings: {
      eyebrow: 'Personalize your space',
      title: 'Settings',
      description: 'Tune the app to the way you design.',
      preferences: 'App preferences',
      language: 'Language',
      appearance: 'Appearance',
      cameraGroup: 'AR & camera',
      cameraPermission: 'Camera Permission',
      notRequested: 'Not requested',
      gestureControls: 'Gesture Controls',
      notAvailable: 'Not available yet',
      support: 'Help & support',
      howToUse: 'How to Use',
      faq: 'FAQ',
      data: 'Data',
      clearProjects: 'Clear Local Projects',
      about: 'About',
      projectInformation: 'Project Information',
      closeAppearance: 'Close appearance settings',
      appearanceDescription: 'Choose the look that feels right for you.',
      light: 'Light',
      lightDescription: 'Bright and clean',
      dark: 'Dark',
      darkDescription: 'Soft on the eyes',
      done: 'Done',
      languageSaved: 'Language updated.',
      lightSelected: 'Light mode selected.',
      darkSelected: 'Dark mode selected.',
      later: 'will be available in a later milestone.',
      noProjects: 'There are no locally saved projects to clear yet.',
      clearConfirm:
        'Clear all locally saved projects? This cannot be undone.',
      projectsCleared: 'All locally saved projects have been cleared.',
      clearCancelled: 'No projects were deleted.',
    },

    faq: {
      back: 'Back to Settings',
      topbar: 'Help & Support',
      title: 'How can we help?',
      description:
        'Find quick answers about designing, furniture, AR, and your saved spaces.',
      questions: [
        'How do I create a design?',
        'How do I add furniture?',
        'How does AR work?',
        'How do I use gesture controls?',
        'How are projects saved?',
        'How do I clear saved projects?',
      ],
      answers: [
        'Choose Create New Design on Home, select a room and style, then review your smart recommendation.',
        'Open a project and choose Furniture, or add a piece from its detail page in Explore.',
        'Enable camera access to view a 3D furniture preview over your live camera feed. This prototype uses a camera overlay rather than true spatial AR.',
        'Open and close your hand to resize furniture. Make a fist to place it, show thumbs up to lock its position, thumbs down to unlock it, and rotate your wrist with an open hand to turn it.',
        'Projects are saved locally in this browser. No account or cloud connection is needed.',
        'Go to Settings, then choose Clear Local Projects under Data.',
      ],
      stillNeedHelp: 'Still need a hand?',
      prototypeDescription:
        'This prototype demonstrates the COSY interior design experience.',
    },
  },

  'zh-CN': {
    nav: {
      home: '首页',
      projects: '项目',
      explore: '探索',
      settings: '设置',
    },

    home: {
      eyebrow: '重新构想你的空间',
      title: '一起设计',
      titleSecondLine: '属于你的空间。',
      description: '创建、探索并预览符合你个人风格的室内空间。',
      createDesign: '创建新设计',
      startDesigning: '开始设计',
      inspiredTitle: '为你推荐',
      inspiredDescription: '根据你的风格获取设计灵感。',
      openInspired: '查看个性化灵感',
      exploreFurniture: '探索家具',
      exploreFurnitureDescription: '探索适合不同房间与风格的家具。',
      continueDesigning: '继续设计',
      seeAll: '查看全部',
    },

    projects: {
      eyebrow: '你的空间',
      title: '我的项目',
      description: '返回房间，继续完善你的设计创意。',
      createDesign: '创建新设计',
      savedNotice:
        '你的设计已保存在此浏览器中，示例项目显示在你的设计下方。',
      emptyNotice: '创建一个设计即可在此查看，示例项目显示在下方。',
      gesturePlacement: '尝试手势摆放',
      newDesign: '新设计',
      sample: '示例 · 进行中',
      furnitureItem: '件家具',
      furnitureItems: '件家具',
      viewDetails: '查看项目详情',
      editProject: '编辑项目',
      deleteProject: '删除项目',
      tryPlacement: '尝试手势摆放',
      deleteConfirm: '确定要删除“{name}”吗？此操作无法撤销。',
    },

    explore: {
      eyebrow: '寻找心仪家具',
      title: '探索家具',
      searchPlaceholder: '搜索家具、风格或房间',
      item: '件',
      items: '件',
      found: '找到',
      clearFilters: '清除筛选',
      matchingFurniture: '符合条件的家具',
      noMatches: '暂时没有符合这些筛选条件的家具。',
      tryAnother: '试试其他房间、风格或搜索关键词。',
      shopByRoom: '按房间选购',
      exploreByStyle: '按风格探索',
      furnitureCategories: '家具类别',
      popularFurniture: '热门家具',
      back: '返回',
      viewAll: '查看全部',
      categoryIntro: '按家具类型浏览，为你的空间寻找合适的家具。',
      furnitureDetails: '家具详情',
      suitableRooms: '适用房间',
      styles: '风格',
      closeDetails: '关闭家具详情',
      backToExplore: '返回探索',
    },

    settings: {
      eyebrow: '打造专属空间',
      title: '设置',
      description: '根据你的设计习惯自定义应用。',
      preferences: '应用偏好设置',
      language: '语言',
      appearance: '外观',
      cameraGroup: 'AR 与相机',
      cameraPermission: '相机权限',
      notRequested: '尚未请求',
      gestureControls: '手势控制',
      notAvailable: '暂未开放',
      support: '帮助与支持',
      howToUse: '使用指南',
      faq: '常见问题',
      data: '数据',
      clearProjects: '清除本地项目',
      about: '关于',
      projectInformation: '项目信息',
      closeAppearance: '关闭外观设置',
      appearanceDescription: '选择你喜欢的界面外观。',
      light: '浅色模式',
      lightDescription: '明亮简洁',
      dark: '深色模式',
      darkDescription: '减少视觉刺激',
      done: '完成',
      languageSaved: '语言已更新。',
      lightSelected: '已选择浅色模式。',
      darkSelected: '已选择深色模式。',
      later: '将在后续开发阶段开放。',
      noProjects: '目前没有可清除的本地项目。',
      clearConfirm: '确定要清除所有本地保存的项目吗？此操作无法撤销。',
      projectsCleared: '所有本地项目已清除。',
      clearCancelled: '没有删除任何项目。',
    },

    faq: {
      back: '返回设置',
      topbar: '帮助与支持',
      title: '需要什么帮助？',
      description: '查看有关设计、家具、AR 和已保存空间的常见问题。',
      questions: [
        '如何创建设计？',
        '如何添加家具？',
        'AR 是如何运作的？',
        '如何使用手势控制？',
        '项目会保存在哪里？',
        '如何清除已保存的项目？',
      ],
      answers: [
        '在首页选择“创建新设计”，选择房间和风格，然后查看智能推荐。',
        '打开一个项目并选择家具，或在“探索”中的家具详情页面添加家具。',
        '启用相机权限后，即可在实时相机画面上查看家具的 3D 预览。此原型使用相机画面叠加效果，并非真正的空间 AR。',
        '张开或握起手掌可以调整家具大小。握拳可放置家具，竖起拇指可锁定位置，拇指朝下可解锁位置，张开手掌并转动手腕可以旋转家具。',
        '项目保存在当前浏览器的本地存储中，不需要账号或云端连接。',
        '进入“设置”，然后在“数据”中选择“清除本地项目”。',
      ],
      stillNeedHelp: '还需要其他帮助吗？',
      prototypeDescription: '此原型用于展示 COSY 室内设计应用的使用体验。',
    },
  },

  ms: {
    nav: {
      home: 'Laman Utama',
      projects: 'Projek',
      explore: 'Teroka',
      settings: 'Tetapan',
    },

    home: {
      eyebrow: 'Ruang anda, nafas baharu',
      title: 'Mari reka',
      titleSecondLine: 'ruang anda.',
      description:
        'Cipta, teroka dan bayangkan ruang dalaman yang mencerminkan diri anda.',
      createDesign: 'Cipta Reka Bentuk Baharu',
      startDesigning: 'Mula mereka bentuk',
      inspiredTitle: 'Inspirasi untuk Anda',
      inspiredDescription:
        'Dapatkan cadangan reka bentuk berdasarkan gaya anda.',
      openInspired: 'Lihat Inspirasi untuk Anda',
      exploreFurniture: 'Teroka Perabot',
      exploreFurnitureDescription:
        'Temui perabot untuk setiap bilik dan gaya.',
      continueDesigning: 'Teruskan mereka bentuk',
      seeAll: 'Lihat semua',
    },

    projects: {
      eyebrow: 'Ruang anda',
      title: 'Projek Saya',
      description: 'Kembali ke bilik anda dan teruskan mencipta idea.',
      createDesign: 'Cipta reka bentuk baharu',
      savedNotice:
        'Reka bentuk anda disimpan dalam pelayar ini. Projek contoh dipaparkan di bawah reka bentuk anda.',
      emptyNotice:
        'Cipta reka bentuk untuk melihatnya di sini. Projek contoh dipaparkan di bawah.',
      gesturePlacement: 'Cuba Penempatan Gerak Isyarat',
      newDesign: 'Reka bentuk baharu',
      sample: 'Contoh · Sedang dibangunkan',
      furnitureItem: 'item perabot',
      furnitureItems: 'item perabot',
      viewDetails: 'Lihat butiran projek',
      editProject: 'Edit projek',
      deleteProject: 'Padam projek',
      tryPlacement: 'Cuba penempatan gerak isyarat',
      deleteConfirm:
        'Adakah anda pasti mahu memadam "{name}"? Tindakan ini tidak boleh dibuat asal.',
    },

    explore: {
      eyebrow: 'Cari perabot pilihan anda',
      title: 'Teroka Perabot',
      searchPlaceholder: 'Cari perabot, gaya atau bilik',
      item: 'item',
      items: 'item',
      found: 'ditemui',
      clearFilters: 'Kosongkan penapis',
      matchingFurniture: 'Perabot yang sepadan',
      noMatches:
        'Tiada perabot yang sepadan dengan penapis ini buat masa ini.',
      tryAnother: 'Cuba bilik, gaya atau kata carian yang lain.',
      shopByRoom: 'Beli mengikut bilik',
      exploreByStyle: 'Teroka mengikut gaya',
      furnitureCategories: 'Kategori perabot',
      popularFurniture: 'Perabot popular',
      back: 'Kembali',
      viewAll: 'Lihat semua',
      categoryIntro:
        'Lihat perabot mengikut jenis untuk mencari pilihan yang sesuai dengan ruang anda.',
      furnitureDetails: 'Butiran perabot',
      suitableRooms: 'Bilik yang sesuai',
      styles: 'Gaya',
      closeDetails: 'Tutup butiran perabot',
      backToExplore: 'Kembali ke Teroka',
    },

    settings: {
      eyebrow: 'Peribadikan ruang anda',
      title: 'Tetapan',
      description: 'Sesuaikan aplikasi mengikut cara anda mereka bentuk.',
      preferences: 'Keutamaan aplikasi',
      language: 'Bahasa',
      appearance: 'Penampilan',
      cameraGroup: 'AR & kamera',
      cameraPermission: 'Kebenaran Kamera',
      notRequested: 'Belum diminta',
      gestureControls: 'Kawalan Gerak Isyarat',
      notAvailable: 'Belum tersedia',
      support: 'Bantuan & sokongan',
      howToUse: 'Cara Penggunaan',
      faq: 'Soalan Lazim',
      data: 'Data',
      clearProjects: 'Kosongkan Projek Tempatan',
      about: 'Perihal',
      projectInformation: 'Maklumat Projek',
      closeAppearance: 'Tutup tetapan penampilan',
      appearanceDescription: 'Pilih penampilan yang sesuai untuk anda.',
      light: 'Cerah',
      lightDescription: 'Terang dan kemas',
      dark: 'Gelap',
      darkDescription: 'Lebih selesa untuk mata',
      done: 'Selesai',
      languageSaved: 'Bahasa telah dikemas kini.',
      lightSelected: 'Mod cerah dipilih.',
      darkSelected: 'Mod gelap dipilih.',
      later: 'akan tersedia dalam fasa pembangunan akan datang.',
      noProjects: 'Tiada projek tempatan untuk dikosongkan buat masa ini.',
      clearConfirm:
        'Kosongkan semua projek yang disimpan secara tempatan? Tindakan ini tidak boleh dibuat asal.',
      projectsCleared: 'Semua projek tempatan telah dikosongkan.',
      clearCancelled: 'Tiada projek dipadamkan.',
    },

    faq: {
      back: 'Kembali ke Tetapan',
      topbar: 'Bantuan & Sokongan',
      title: 'Bagaimanakah kami boleh membantu?',
      description:
        'Cari jawapan ringkas tentang reka bentuk, perabot, AR dan ruang yang disimpan.',
      questions: [
        'Bagaimanakah saya mencipta reka bentuk?',
        'Bagaimanakah saya menambah perabot?',
        'Bagaimanakah AR berfungsi?',
        'Bagaimanakah saya menggunakan kawalan gerak isyarat?',
        'Bagaimanakah projek disimpan?',
        'Bagaimanakah saya mengosongkan projek yang disimpan?',
      ],
      answers: [
        'Pilih Create New Design pada halaman utama, pilih bilik dan gaya, kemudian semak cadangan pintar anda.',
        'Buka projek dan pilih Furniture, atau tambah perabot melalui halaman butiran perabot dalam Explore.',
        'Benarkan akses kamera untuk melihat pratonton perabot 3D pada paparan kamera langsung. Prototaip ini menggunakan tindanan kamera dan bukannya AR ruang sebenar.',
        'Buka dan genggam tangan untuk mengubah saiz perabot. Genggam tangan untuk meletakkan perabot, tunjuk ibu jari ke atas untuk mengunci kedudukan, ibu jari ke bawah untuk membuka kunci, dan putar pergelangan tangan dengan tangan terbuka untuk memutarkan perabot.',
        'Projek disimpan secara tempatan dalam pelayar ini. Akaun atau sambungan awan tidak diperlukan.',
        'Pergi ke Tetapan, kemudian pilih Kosongkan Projek Tempatan di bawah Data.',
      ],
      stillNeedHelp: 'Masih memerlukan bantuan?',
      prototypeDescription:
        'Prototaip ini menunjukkan pengalaman reka bentuk dalaman COSY.',
    },
  },
} as const

export type TranslationKey = keyof typeof translations.en

export function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)

    if (saved === 'en' || saved === 'zh-CN' || saved === 'ms') {
      return saved
    }
  } catch {
    // Use English if browser storage is unavailable.
  }

  return 'en'
}

export function getTranslations(language: Language) {
  return translations[language]
}