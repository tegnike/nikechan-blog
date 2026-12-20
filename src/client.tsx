import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import Chart from 'chart.js/auto'; // Chart.jsをインポート
import { GalleryModalProvider } from './context/GalleryModalContext'
import { GalleryModal } from './components/GalleryModal'
import type { GalleryModalItem } from './context/GalleryModalContext'

let dailyMetricsChartInstance: Chart | null = null; // チャートインスタンスを保持する変数

function bootstrap() {
  // モーダル専用のルート要素
  const container = document.createElement('div')
  document.body.appendChild(container)
  createRoot(container).render(
    <GalleryModalProvider>
      <GalleryModal />
    </GalleryModalProvider>
  )

  // クリックイベントをデリゲーションで取得 (ギャラリー用)
  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement).closest('.gallery-item') as HTMLElement | null
    if (!target) return
    const item: GalleryModalItem = {
      src: target.getAttribute('data-src') || '',
      caption: target.getAttribute('data-caption') || '',
      url: target.getAttribute('data-url') || undefined,
      caption2: target.getAttribute('data-caption2') || undefined,
      url2: target.getAttribute('data-url2') || undefined,
    }
    ;(window as any).openGalleryModal?.(item)
  })

  // プロフィール切り替え機能を追加
  function setupProfileToggle() {
    const profileButtons = document.querySelectorAll('[data-profile]') as NodeListOf<HTMLButtonElement>
    if (profileButtons.length === 0) return // About ページ以外では何もしない

    profileButtons.forEach((button) => {
      button.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement
        const profileId = target.getAttribute('data-profile')
        if (!profileId) return

        // すべてのプロフィールを非表示
        document.querySelectorAll('[id$="-profile"]').forEach((profile) => {
          profile.classList.add('hidden')
        })

        // 選択したプロフィールを表示
        const targetProfile = document.getElementById(`${profileId}-profile`)
        if (targetProfile) targetProfile.classList.remove('hidden')

        // ボタンのアクティブ状態を更新
        profileButtons.forEach((btn) => {
          btn.classList.remove('active', 'bg-gradient-to-r', 'from-purple-500', 'to-pink-500', 'text-white', 'shadow-lg')
          btn.classList.add('text-gray-300', 'hover:text-white')
        })
        target.classList.add('active', 'bg-gradient-to-r', 'from-purple-500', 'to-pink-500', 'text-white', 'shadow-lg')
        target.classList.remove('text-gray-300', 'hover:text-white')
      })
    })
  }

  // 文字起こしトグル機能
  function setupTranscriptToggle() {
    const btn = document.getElementById('toggle-transcript-button')
    if (!btn) return
    const icon = document.getElementById('transcript-icon')
    const content = document.getElementById('transcript-content')
    if (!icon || !content) return
    btn.addEventListener('click', () => {
      const isOpen = !content.classList.toggle('hidden')
      icon.classList.toggle('fa-chevron-up', isOpen)
      icon.classList.toggle('fa-chevron-down', !isOpen)
    })
  }

  // 汎用タブ切り替え機能（例: BlogDetailV3の分析タブなど）
  function setupTabs() {
    const tabContainers = document.querySelectorAll<HTMLElement>('[data-tab-container]')
    if (tabContainers.length === 0) return

    tabContainers.forEach(container => {
      const triggers = container.querySelectorAll<HTMLButtonElement>('.tab-trigger')
      const contents = container.querySelectorAll<HTMLElement>('.tab-content')
      if (triggers.length === 0 || contents.length === 0) return

      triggers.forEach(tr => {
        tr.addEventListener('click', () => {
          const targetId = tr.getAttribute('data-target') // data-target属性を使用
          if (!targetId) return

          triggers.forEach(t => t.classList.remove('active')) // `active`クラスは汎用的な例
          tr.classList.add('active') // `active`クラスは汎用的な例

          contents.forEach(ct => {
            ct.classList.toggle('hidden', ct.id !== targetId) // IDで一致判定
          })
        })
      })

      // 初期状態でアクティブなタブを設定 (最初のトリガーをアクティブにするなど)
      if (triggers.length > 0 && !container.querySelector('.tab-trigger.active')) {
          // 既にアクティブなトリガーがなければ最初のトリガーをクリック
          triggers[0].click();
      }
    })
  }

  // ヘッダの各ドロップダウン（クリック開閉）
  function setupHeaderDropdowns() {
    const dropdowns = document.querySelectorAll<HTMLElement>('[data-header-dropdown]')
    if (dropdowns.length === 0) return

    const closeDropdown = (dropdown: HTMLElement) => {
      const trigger = dropdown.querySelector<HTMLButtonElement>('[data-header-dropdown-trigger]')
      const menu = dropdown.querySelector<HTMLElement>('[data-header-dropdown-menu]')
      menu?.classList.add('hidden')
      trigger?.setAttribute('aria-expanded', 'false')
    }

    dropdowns.forEach((dropdown) => {
      const trigger = dropdown.querySelector<HTMLButtonElement>('[data-header-dropdown-trigger]')
      const menu = dropdown.querySelector<HTMLElement>('[data-header-dropdown-menu]')
      if (!trigger || !menu) return

      trigger.addEventListener('click', (e) => {
        e.preventDefault()
        const shouldOpen = menu.classList.contains('hidden')
        dropdowns.forEach(closeDropdown)
        if (shouldOpen) {
          menu.classList.remove('hidden')
          trigger.setAttribute('aria-expanded', 'true')
        }
      })
    })

    document.addEventListener('click', (e) => {
      const target = e.target as Node
      dropdowns.forEach((dropdown) => {
        if (!dropdown.contains(target)) closeDropdown(dropdown)
      })
    })

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return
      dropdowns.forEach(closeDropdown)
    })
  }

  // 汎用コピー機能（data-copy-text属性を持つボタンに対応）
  function setupCopyButtons() {
    const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy-text]')
    if (buttons.length === 0) return

    buttons.forEach(button => {
      const defaultLabel = button.getAttribute('data-copy-default') ?? button.textContent ?? ''
      const successLabel = button.getAttribute('data-copy-success') ?? 'Copied!'
      const errorLabel = button.getAttribute('data-copy-error') ?? 'コピーに失敗しました'

      button.addEventListener('click', async () => {
        const text = button.getAttribute('data-copy-text')
        if (!text) return

        button.disabled = true

        const restore = () => {
          setTimeout(() => {
            button.textContent = defaultLabel
            button.disabled = false
          }, 1500)
        }

        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text)
          } else {
            const textarea = document.createElement('textarea')
            textarea.value = text
            textarea.style.position = 'fixed'
            textarea.style.top = '-9999px'
            document.body.appendChild(textarea)
            textarea.focus()
            textarea.select()
            document.execCommand('copy')
            document.body.removeChild(textarea)
          }

          button.textContent = successLabel
        } catch (err) {
          console.error('Failed to copy text', err)
          button.textContent = errorLabel
        } finally {
          restore()
        }
      })
    })
  }

  // ライセンスコピーボタンの機能
  function setupLicenseCopyButton() {
    const button = document.getElementById('copy-license-btn') as HTMLButtonElement | null
    const content = document.getElementById('license-content') as HTMLElement | null
    if (!button || !content) return

    const originalHTML = button.innerHTML

    button.addEventListener('click', async () => {
      const text = content.textContent || ''
      if (!text) return

      button.disabled = true

      const restore = () => {
        setTimeout(() => {
          button.innerHTML = originalHTML
          button.disabled = false
        }, 2000)
      }

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text)
        } else {
          const textarea = document.createElement('textarea')
          textarea.value = text
          textarea.style.position = 'fixed'
          textarea.style.top = '-9999px'
          document.body.appendChild(textarea)
          textarea.focus()
          textarea.select()
          document.execCommand('copy')
          document.body.removeChild(textarea)
        }

        button.innerHTML = `
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
          コピーしました！
        `
      } catch (err) {
        console.error('Failed to copy license text', err)
        button.innerHTML = `
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
          コピーに失敗しました
        `
      } finally {
        restore()
      }
    })
  }

  // 言語切り替え機能
  function setupLanguageSwitcher() {
    const desktopBtn = document.getElementById('language-switcher') as HTMLButtonElement | null
    const mobileBtn = document.getElementById('mobile-language-switcher') as HTMLButtonElement | null
    const buttons = [desktopBtn, mobileBtn].filter(Boolean) as HTMLButtonElement[]

    if (buttons.length === 0) return

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const currentLocale = button.getAttribute('data-current-locale') || 'ja'
        const newLocale = currentLocale === 'ja' ? 'en' : 'ja'
        const url = new URL(window.location.href)
        url.searchParams.set('lang', newLocale)
        window.location.href = url.toString()
      })
    })
  }

  // トップページ: ヘッダーをヒーローに重ね、ヒーローを過ぎたら白い帯に切り替える。
  // ヒーローの立ち絵はポインターの位置に合わせて少しだけ動かす。
  function setupHomeHero() {
    const header = document.querySelector<HTMLElement>('[data-site-header].site-header--overlay')
    const hero = document.querySelector<HTMLElement>('[data-home-hero]')
    if (!header || !hero) return

    const updateHeader = () => {
      header.classList.toggle('is-stuck', window.scrollY > hero.offsetHeight - header.offsetHeight)
    }
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    window.addEventListener('resize', updateHeader)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    hero.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return
      hero.style.setProperty('--px', (event.clientX / window.innerWidth - 0.5).toFixed(3))
      hero.style.setProperty('--py', (event.clientY / window.innerHeight - 0.5).toFixed(3))
    })
  }

  // トップページ: キャラクターの切り替え。パネルは全員分がサーバーで描画済みなので、表示と色だけ切り替える。
  function setupCharacterTabs() {
    const stage = document.querySelector<HTMLElement>('[data-character-stage]')
    if (!stage) return
    const tabs = Array.from(stage.querySelectorAll<HTMLButtonElement>('[data-character-tab]'))

    const select = (index: number, focus = false) => {
      tabs.forEach((tab, i) => {
        const selected = i === index
        const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '')
        tab.setAttribute('aria-selected', String(selected))
        tab.tabIndex = selected ? 0 : -1
        if (!panel) return
        panel.hidden = !selected
        panel.classList.remove('is-in')
        if (selected) {
          stage.style.setProperty('--c', panel.dataset.color ?? '')
          stage.style.setProperty('--c-soft', panel.dataset.soft ?? '')
          void panel.offsetWidth // 入場アニメーションを毎回やり直す
          panel.classList.add('is-in')
        }
      })
      if (focus) tabs[index].focus()
    }

    tabs.forEach((tab, index) => {
      tab.tabIndex = index === 0 ? 0 : -1
      tab.addEventListener('click', () => select(index))
      tab.addEventListener('keydown', (event) => {
        const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
        if (step === 0) return
        event.preventDefault()
        select((index + step + tabs.length) % tabs.length, true)
      })
    })
  }

  // AITuberKit embeds focus their message input after mounting. Defer mounting
  // until the chat area is mostly visible so initial page load stays at the top.
  function setupAITuberChatEmbed() {
    const embeds = document.querySelectorAll<HTMLElement>(
      '[data-aituber-kit-deferred-embed]'
    )
    if (embeds.length === 0) return

    type AITuberKitEmbedApi = {
      mount: (target: HTMLElement) => HTMLIFrameElement | null
    }

    const embedWindow = window as typeof window & {
      AITuberKitEmbed?: AITuberKitEmbedApi
    }

    let scriptPromise: Promise<AITuberKitEmbedApi> | null = null
    const loadEmbedScript = () => {
      if (embedWindow.AITuberKitEmbed) {
        return Promise.resolve(embedWindow.AITuberKitEmbed)
      }
      if (scriptPromise) return scriptPromise

      scriptPromise = new Promise<AITuberKitEmbedApi>((resolve, reject) => {
        const script = document.createElement('script')
        script.src = 'https://aituberkit.com/embed.js'
        script.async = true
        script.dataset.aituberKitEmbedLoader = ''
        script.addEventListener('load', () => {
          if (embedWindow.AITuberKitEmbed) {
            resolve(embedWindow.AITuberKitEmbed)
          } else {
            reject(new Error('AITuberKit embed API was not initialized'))
          }
        }, { once: true })
        script.addEventListener('error', () => {
          reject(new Error('Failed to load AITuberKit embed script'))
        }, { once: true })
        document.head.appendChild(script)
      })

      return scriptPromise
    }

    const mount = async (element: HTMLElement) => {
      if (element.dataset.aituberKitMounted === 'true') return
      element.dataset.aituberKitMounted = 'true'
      try {
        const api = await loadEmbedScript()
        api.mount(element)
      } catch (error) {
        delete element.dataset.aituberKitMounted
        console.error('Failed to mount AITuberKit embed', error)
      }
    }

    if (!('IntersectionObserver' in window)) {
      embeds.forEach((element) => void mount(element))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const requiredVisibleHeight = Math.min(
          entry.boundingClientRect.height * 0.75,
          window.innerHeight * 0.65
        )
        if (!entry.isIntersecting || entry.intersectionRect.height < requiredVisibleHeight) return

        observer.unobserve(entry.target)
        void mount(entry.target as HTMLElement)
      })
    }, { threshold: [0.25, 0.5, 0.75] })

    embeds.forEach((element) => observer.observe(element))
  }

  // モバイルメニュー（Menuボタンの開閉）
  function setupMobileMenu() {
    const btn = document.getElementById('mobile-menu-button') as HTMLButtonElement | null
    const panel = document.getElementById('mobile-menu') as HTMLElement | null
    if (!btn || !panel) return

    let open = false

    const lockPageScroll = () => {
      document.documentElement.classList.add('site-mobile-menu-open')
      document.body.classList.add('site-mobile-menu-open')
    }

    const unlockPageScroll = () => {
      document.documentElement.classList.remove('site-mobile-menu-open')
      document.body.classList.remove('site-mobile-menu-open')
    }

    const openMenu = () => {
      panel.classList.remove('hidden')
      btn.setAttribute('aria-expanded', 'true')
      lockPageScroll()
      open = true
    }
    const closeMenu = () => {
      panel.classList.add('hidden')
      btn.setAttribute('aria-expanded', 'false')
      if (open) unlockPageScroll()
      open = false
    }

    btn.addEventListener('click', (e) => {
      e.preventDefault()
      open ? closeMenu() : openMenu()
    })

    // 外側クリックで閉じる
    document.addEventListener('click', (e) => {
      if (!open) return
      const target = e.target as Node
      if (!panel.contains(target) && !btn.contains(target)) {
        closeMenu()
      }
    })

    // Esc で閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && open) closeMenu()
    })

    // メニュー内のリンククリックで閉じる
    panel.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => closeMenu())
    })

    // 画面幅がmd以上になったら閉じる（レイアウト切替時の取りこぼし防止）
    const mq = window.matchMedia('(min-width: 768px)')
    const handleMq = (e: MediaQueryListEvent | MediaQueryList) => {
      if ((e as MediaQueryList).matches || (e as MediaQueryListEvent).matches) {
        closeMenu()
      }
    }
    // 初期と変更時
    handleMq(mq)
    mq.addEventListener('change', handleMq)
  }

  // ブログページの年月タブ切り替え機能
  function setupBlogMonthTabs() {
    const monthTabsContainer = document.querySelector('[data-month-tabs]') // クラスセレクタをdata属性に置き換え
    if (!monthTabsContainer) return // ブログページ以外では何もしない

    const monthTabs = monthTabsContainer.querySelectorAll<HTMLButtonElement>('.month-tab')
    const monthContents = document.querySelectorAll<HTMLElement>('.month-content')

    if (monthTabs.length === 0 || monthContents.length === 0) return

    monthTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const clickedTab = e.currentTarget as HTMLButtonElement
        const targetMonth = clickedTab.getAttribute('data-tab')
        if (!targetMonth) return

        // すべてのタブのスタイルを非アクティブに
        monthTabs.forEach(t => {
          t.classList.remove('bg-gray-600', 'ring-2', 'ring-white', 'font-bold')
          t.classList.add('bg-gray-700')
        })

        // クリックされたタブのスタイルをアクティブに
        clickedTab.classList.add('bg-gray-600', 'ring-2', 'ring-white', 'font-bold')
        clickedTab.classList.remove('bg-gray-700')

        // すべてのコンテンツを非表示に
        monthContents.forEach(content => {
          content.classList.add('hidden')
          content.classList.remove('block') // blockクラスも削除
        })

        // 対応するコンテンツを表示
        const targetContent = document.querySelector(`.month-content[data-content="${targetMonth}"]`) as HTMLElement | null
        if (targetContent) {
          targetContent.classList.remove('hidden')
          targetContent.classList.add('block') // blockクラスを追加して表示
        }
      })
    })

    // 初期状態（最初のタブ）はSSR側で設定されている ('block' classが付与されている)
    // ため、クライアントサイドでの初期クリックは不要
  }

  // カテゴリタブ切り替え機能 (NIKELOG / TECHBLOG)
  function setupCategoryTabs() {
    const categoryTabs = document.querySelectorAll<HTMLButtonElement>('.category-tab')
    if (categoryTabs.length === 0) return // ブログページ以外では何もしない

    const categoryContents = document.querySelectorAll<HTMLElement>('.category-content')

    categoryTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const clickedTab = e.currentTarget as HTMLButtonElement
        const targetCategory = clickedTab.getAttribute('data-category')
        if (!targetCategory) return

        // タブのスタイルを更新
        categoryTabs.forEach(t => {
          t.classList.remove('active', 'bg-white/20')
        })
        clickedTab.classList.add('active', 'bg-white/20')

        // コンテンツの表示切り替え
        categoryContents.forEach(ct => {
          const contentCat = ct.getAttribute('data-content')
          if (contentCat === targetCategory) {
            ct.classList.remove('hidden')
            ct.classList.add('block')
          } else {
            ct.classList.add('hidden')
            ct.classList.remove('block')
          }
        })
      })
    })
  }

  // Tech Blog ページネーション機能
  function setupTechBlogPagination() {
    const techBlogContainer = document.getElementById('category-techblog')
    if (!techBlogContainer) return // TechBlogコンポーネントがない場合は何もしない

    const paginationControlsList = techBlogContainer.querySelectorAll('.pagination-controls') as NodeListOf<HTMLElement>
    const articleList = techBlogContainer.querySelector('.article-list') as HTMLElement | null
    const paginationInfo = techBlogContainer.querySelector('.pagination-info') as HTMLElement | null

    if (paginationControlsList.length === 0 || !articleList || !paginationInfo) return

    const totalPages = parseInt(paginationControlsList[0].dataset.totalPages || '1', 10)
    const totalArticles = parseInt(paginationInfo.dataset.totalArticles || '0', 10)
    const articlesPerPage = parseInt(paginationInfo.dataset.articlesPerPage || '15', 10)
    const locale = document.documentElement.lang === 'en' ? 'en' : 'ja'
    let currentPage = parseInt(paginationControlsList[0].dataset.currentPage || '1', 10)

    const updateView = () => {
      // 記事の表示/非表示を切り替え
      const articles = articleList.querySelectorAll('.article-item') as NodeListOf<HTMLElement>
      articles.forEach(article => {
        const pageItem = parseInt(article.dataset.pageItem || '0', 10)
        article.classList.toggle('hidden', pageItem !== currentPage)
      })

      // ページネーションボタンの状態を更新
      paginationControlsList.forEach(paginationControls => {
        const buttons = paginationControls.querySelectorAll('.pagination-button') as NodeListOf<HTMLButtonElement>
        buttons.forEach(button => {
          const page = parseInt(button.dataset.page || '0', 10)
          const action = button.dataset.pageAction

          // ページ番号ボタンのアクティブ状態
          if (page > 0) {
            button.classList.toggle('active', page === currentPage)
            button.classList.toggle('blog-pagination-button--active', page === currentPage)
            if (page === currentPage) {
              button.setAttribute('aria-current', 'page')
            } else {
              button.removeAttribute('aria-current')
            }
          }

          // 表示するページ番号ボタンの範囲を調整 (常に5つ表示)
          const maxVisibleButtons = 5
          const startPage = Math.max(1, Math.min(currentPage - 2, totalPages - maxVisibleButtons + 1))
          const endPage = Math.min(totalPages, startPage + maxVisibleButtons - 1)
          if (button.classList.contains('page-number')) {
            const pageNum = parseInt(button.dataset.page || '0', 10);
            button.classList.toggle('hidden', pageNum < startPage || pageNum > endPage);
          }

          // アクションボタンの表示/非表示
          if (action === 'first' || action === 'prev') {
            button.classList.toggle('hidden', currentPage <= 1)
          }
          if (action === 'next' || action === 'last') {
            button.classList.toggle('hidden', currentPage >= totalPages)
          }
        })

        paginationControls.dataset.currentPage = currentPage.toString()
      })

      // 表示件数情報を更新
      const startArticleIndex = (currentPage - 1) * articlesPerPage + 1
      const endArticleIndex = Math.min(currentPage * articlesPerPage, totalArticles)
      paginationInfo.textContent = locale === 'ja'
        ? `全${totalArticles}件中 ${startArticleIndex}-${endArticleIndex}件`
        : `Showing ${startArticleIndex}-${endArticleIndex} of ${totalArticles}`

    }

    paginationControlsList.forEach(paginationControls => {
      paginationControls.addEventListener('click', (e) => {
        const target = e.target as HTMLElement
        const button = target.closest('.pagination-button') as HTMLButtonElement | null
        if (!button) return

        const page = parseInt(button.dataset.page || '0', 10)
        const action = button.dataset.pageAction
        let newPage = currentPage

        if (page > 0) {
          newPage = page
        } else if (action) {
          switch (action) {
            case 'first': newPage = 1; break;
            case 'prev': newPage = Math.max(1, currentPage - 1); break;
            case 'next': newPage = Math.min(totalPages, currentPage + 1); break;
            case 'last': newPage = totalPages; break;
          }
        }

        if (newPage !== currentPage) {
          currentPage = newPage
          updateView()
          // ページトップにスクロール (TechBlogコンテナのトップが良いかも)
          // techBlogContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.scrollTo({ top: techBlogContainer.offsetTop - 80, behavior: 'smooth' }) // ヘッダー分オフセット
        }
      })
    })

    // 初期表示更新 (不要かもしれないが念のため)
    // updateView(); 
  }

  // BlogDetailV3 のハイドレーション
  function setupBlogDetailHydration() {
    const container = document.getElementById('blog-detail-v3-container')
    if (!container) return
    const propsStr = container.getAttribute('data-props')
    if (!propsStr) return
    let props: any
    try {
      props = JSON.parse(propsStr)
    } catch (e) {
      console.error('Failed to parse BlogDetailV3 props:', e)
      return
    }

    import('./components/BlogDetailV3').then(mod => {
      const BlogDetailV3 = mod.BlogDetailV3 as any
      hydrateRoot(container, <BlogDetailV3 {...props} />)
    }).catch(err => {
      console.error('Failed to hydrate BlogDetailV3:', err)
    })
  }

  // NikeLog チャート初期化機能
  function setupNikeLogChart() {
    // 既存のチャートがあれば破棄する
    if (dailyMetricsChartInstance) {
      dailyMetricsChartInstance.destroy();
      dailyMetricsChartInstance = null; // 念のためnullに戻す
    }

    const canvas = document.getElementById('dailyMetricsChart') as HTMLCanvasElement | null;
    if (!canvas) {
      return;
    }

    const metricsDataString = canvas.dataset.metrics;
    if (!metricsDataString) {
      console.warn('No metrics data found on canvas.');
      return;
    }

    let rawData: { date: string; sessions: number; messages: number; repeats: number }[];
    try {
      rawData = JSON.parse(metricsDataString);
    } catch (e) {
      console.error('Failed to parse metrics data:', e);
      return;
    }

    // 日付表示用の関数
    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString('ja-JP', {
        month: '2-digit',
        day: '2-digit'
      }).replace('/', '/');
    };

    // 指定日数以内のデータだけを抽出する関数
    const filterByDays = (data: typeof rawData, days: number) => {
      const now = new Date();
      const msPerDay = 1000 * 60 * 60 * 24;
      return data.filter(m => {
        const date = new Date(m.date);
        const diffDays = Math.floor((now.getTime() - date.getTime()) / msPerDay);
        // 未来の日付は除外し、範囲内の日付のみ含める
        return diffDays >= 0 && diffDays <= days;
      });
    };

    // 画面サイズに応じたデータのフィルタリング
    const getFilteredData = () => {
      if (window.innerWidth >= 1024) {
        return filterByDays(rawData, 120); // PC: 当日含めて120日分
      } else if (window.innerWidth >= 768) {
        return filterByDays(rawData, 90); // タブレット: 当日含めて90日分
      } else {
        return filterByDays(rawData, 30); // スマホ: 当日含めて30日分
      }
    };

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let currentData = getFilteredData();
    dailyMetricsChartInstance = new Chart(ctx, { 
      type: 'line',
      data: {
        labels: currentData.map(m => formatDate(m.date)),
        datasets: [
          {
            label: 'セッション数',
            data: currentData.map(m => m.sessions),
            borderColor: '#4ECDC4',
            tension: 0.1,
            yAxisID: 'y1',
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 4
          },
          {
            label: 'メッセージ数',
            data: currentData.map(m => m.messages),
            borderColor: '#FF6B6B',
            tension: 0.1,
            yAxisID: 'y2',
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 4
          },
          {
            label: 'リピートユーザー数',
            data: currentData.map(m => m.repeats),
            borderColor: '#FFD93D',
            tension: 0.1,
            yAxisID: 'y1',
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 4,
            borderDash: [5, 5]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            position: 'top',
            align: 'start',
            labels: {
              boxWidth: 15,
              padding: 15
            }
          },
          tooltip: {
            callbacks: {
              afterBody: function(context: any) { // Tooltip コールバックの型付け
                const index = context[0].dataIndex;
                // currentData はクロージャで参照される
                const dataPoint = currentData[index];
                if (!dataPoint) return ''; // データポイントが存在しない場合
                const sessions = dataPoint.sessions;
                const repeats = dataPoint.repeats;
                const repeatRate = sessions > 0 ? ((repeats / sessions) * 100).toFixed(1) : '0.0';
                return `リピート率: ${repeatRate}%`;
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              display: true,
              color: 'rgba(255, 255, 255, 0.1)'
            },
            ticks: {
              maxRotation: 45,
              minRotation: 45,
              padding: 5,
              color: 'rgba(255, 255, 255, 0.8)',
              font: {
                size: 11
              }
            }
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: 'セッション数・リピート数',
              color: '#4ECDC4',
              font: {
                size: 12
              }
            },
            grid: {
              color: 'rgba(255, 255, 255, 0.1)'
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.8)',
              padding: 8,
              font: {
                size: 11
              }
            }
          },
          y2: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: 'メッセージ数',
              color: '#FF6B6B',
              font: {
                size: 12
              }
            },
            grid: {
              display: false
            },
            ticks: {
              color: 'rgba(255, 255, 255, 0.8)',
              padding: 8,
              font: {
                size: 11
              }
            }
          }
        }
      }
    });

    // リサイズイベントの処理
    let resizeTimeout: number;
    window.addEventListener('resize', function() {
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(function() { // window.setTimeout を使用
        currentData = getFilteredData(); // 再計算
        // インスタンスが存在するか確認してから更新
        if (dailyMetricsChartInstance) {
          dailyMetricsChartInstance.data.labels = currentData.map(m => formatDate(m.date));
          dailyMetricsChartInstance.data.datasets[0].data = currentData.map(m => m.sessions);
          dailyMetricsChartInstance.data.datasets[1].data = currentData.map(m => m.messages);
          dailyMetricsChartInstance.data.datasets[2].data = currentData.map(m => m.repeats);
          dailyMetricsChartInstance.update();
        }
      }, 250);
    });
  }

  // チュートリアルページの画像/動画タブ切り替え
  function setupTutorialTabs() {
    const containers = document.querySelectorAll<HTMLElement>('[data-tutorial-tab-container]')
    if (containers.length === 0) return

    containers.forEach(container => {
      const triggers = Array.from(container.querySelectorAll<HTMLButtonElement>('[data-tutorial-tab-trigger]'))
      const contents = Array.from(container.querySelectorAll<HTMLElement>('[data-tutorial-tab-content]'))
      if (triggers.length === 0 || contents.length === 0) return

      const contentModes = new Set(contents.map(content => content.dataset.tutorialTabContent).filter(Boolean))

      const applyMode = (mode: string, updateUrl: boolean) => {
        contents.forEach(content => {
          const isMatch = content.dataset.tutorialTabContent === mode
          content.classList.toggle('hidden', !isMatch)

          if (!isMatch) {
            content.querySelectorAll('video').forEach(video => video.pause())
          }
        })

        triggers.forEach(trigger => {
          const isActive = trigger.dataset.tutorialTabTrigger === mode
          const activeClasses = (trigger.dataset.activeClasses ?? '').split(' ').filter(Boolean)
          const inactiveClasses = (trigger.dataset.inactiveClasses ?? '').split(' ').filter(Boolean)
          const label = trigger.querySelector<HTMLElement>('.tutorial-mode-card__label')

          if (activeClasses.length > 0 || inactiveClasses.length > 0) {
            trigger.classList.remove(...activeClasses, ...inactiveClasses)
            trigger.classList.add(...(isActive ? activeClasses : inactiveClasses))
          }

          label?.classList.toggle('tutorial-mode-card__label--active', isActive)
          trigger.setAttribute('aria-selected', isActive ? 'true' : 'false')
        })

        if (updateUrl) {
          const url = new URL(window.location.href)
          url.hash = ''
          if (mode === 'image') {
            url.searchParams.delete('tab')
          } else {
            url.searchParams.set('tab', mode)
          }
          window.history.replaceState(null, '', `${url.pathname}${url.search}`)
        }
      }

      triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
          const mode = trigger.dataset.tutorialTabTrigger
          if (!mode) return
          applyMode(mode, true)
        })
      })

      const queryMode = new URLSearchParams(window.location.search).get('tab') ?? ''
      const hashMode = window.location.hash.replace('#', '')
      const initialMode = contentModes.has(queryMode) ? queryMode : hashMode
      const defaultTrigger =
        (contentModes.has(initialMode) ? triggers.find(trigger => trigger.dataset.tutorialTabTrigger === initialMode) : undefined) ??
        triggers.find(trigger => trigger.getAttribute('aria-selected') === 'true') ??
        triggers[0]

      if (defaultTrigger?.dataset.tutorialTabTrigger) {
        applyMode(defaultTrigger.dataset.tutorialTabTrigger, false)
      }
    })
  }

  // 動画チュートリアルの参照方法切り替え
  function setupVideoModeToggle() {
    const containers = document.querySelectorAll<HTMLElement>('[data-video-mode-container]')
    if (containers.length === 0) return

    containers.forEach(container => {
      const triggers = Array.from(container.querySelectorAll<HTMLButtonElement>('[data-video-mode-trigger]'))
      const contents = Array.from(container.querySelectorAll<HTMLElement>('[data-video-mode-content]'))
      if (triggers.length === 0 || contents.length === 0) return

      const applyMode = (mode: string) => {
        contents.forEach(content => {
          const isMatch = content.dataset.videoModeContent === mode
          content.classList.toggle('hidden', !isMatch)
        })

        triggers.forEach(trigger => {
          const isActive = trigger.dataset.videoModeTrigger === mode
          const activeClasses = (trigger.dataset.activeClasses ?? '').split(' ').filter(Boolean)
          const inactiveClasses = (trigger.dataset.inactiveClasses ?? '').split(' ').filter(Boolean)

          if (activeClasses.length > 0 || inactiveClasses.length > 0) {
            trigger.classList.remove(...activeClasses, ...inactiveClasses)
            if (isActive && activeClasses.length > 0) {
              trigger.classList.add(...activeClasses)
            }
            if (!isActive && inactiveClasses.length > 0) {
              trigger.classList.add(...inactiveClasses)
            }
          }

          trigger.setAttribute('aria-pressed', isActive ? 'true' : 'false')
        })
      }

      triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
          const mode = trigger.dataset.videoModeTrigger
          if (!mode) return
          applyMode(mode)
        })
      })

      const defaultTrigger =
        triggers.find(trigger => trigger.getAttribute('aria-pressed') === 'true') ?? triggers[0]
      if (defaultTrigger?.dataset.videoModeTrigger) {
        applyMode(defaultTrigger.dataset.videoModeTrigger)
      }
    })
  }

  // 動画生成ツール切り替え機能
  function setupVideoToolToggle() {
    const activeButtons = document.querySelectorAll('.video-tool-btn-active') as NodeListOf<HTMLButtonElement>
    const inactiveButtons = document.querySelectorAll('.video-tool-btn-inactive') as NodeListOf<HTMLButtonElement>
    const allButtons = [...Array.from(activeButtons), ...Array.from(inactiveButtons)]
    const contents = document.querySelectorAll('.video-tool-content') as NodeListOf<HTMLElement>
    if (allButtons.length === 0 || contents.length === 0) return

    allButtons.forEach(button => {
      button.addEventListener('click', () => {
        const targetTool = button.getAttribute('data-video-tool')
        if (!targetTool) return

        // ボタンのアクティブ状態を更新
        allButtons.forEach(btn => {
          const isTarget = btn.getAttribute('data-video-tool') === targetTool

          if (isTarget) {
            // アクティブスタイル
            btn.className = 'video-tool-btn-active px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-purple-600 text-white'
          } else {
            // 非アクティブスタイル
            btn.className = 'video-tool-btn-inactive px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-white/50 border border-purple-200 text-gray-800 hover:bg-purple-50'
          }
        })

        // コンテンツの表示切り替え
        contents.forEach(content => {
          if (content.id === `video-content-${targetTool}`) {
            content.classList.remove('hidden')
          } else {
            content.classList.add('hidden')
          }
        })
      })
    })
  }

  // コードブロックのコピーボタン
  function setupCodeCopyButtons() {
    document.querySelectorAll('.code-copy-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const codeBlock = btn.closest('.code-block')
        const code = codeBlock?.querySelector('code')?.textContent
        if (code) {
          navigator.clipboard.writeText(code).then(() => {
            btn.textContent = 'Copied!'
            setTimeout(() => { btn.textContent = 'Copy' }, 1500)
          })
        }
      })
    })
  }

  function setupShareButtons() {
    // Xでシェア
    document.querySelectorAll<HTMLElement>('[data-share-x]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-title') || ''
        const url = window.location.href
        const text = `${title}\n${url}`
        window.open(
          `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`,
          '_blank',
          'noopener,noreferrer'
        )
      })
    })

    // URLコピー
    document.querySelectorAll<HTMLElement>('[data-share-copy-url]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
          const svg = btn.querySelector('svg')
          if (svg) svg.style.display = 'none'
          btn.insertAdjacentHTML('beforeend', '<span class="text-xs font-medium">Copied!</span>')
          setTimeout(() => {
            const span = btn.querySelector('span')
            if (span) span.remove()
            if (svg) svg.style.display = ''
          }, 1500)
        })
      })
    })
  }

  function setupMarkdownCopyButton() {
    document.querySelectorAll<HTMLElement>('[data-copy-markdown]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sourceId = btn.getAttribute('data-markdown-source') || ''
        const source = sourceId ? document.getElementById(sourceId) : null
        const markdown =
          source instanceof HTMLTextAreaElement
            ? source.value
            : source?.textContent || ''
        navigator.clipboard.writeText(markdown).then(() => {
          const svg = btn.querySelector('svg')
          if (svg) svg.style.display = 'none'
          btn.insertAdjacentHTML('beforeend', '<span class="text-xs font-medium">Copied!</span>')
          setTimeout(() => {
            const span = btn.querySelector('span')
            if (span) span.remove()
            if (svg) svg.style.display = ''
          }, 1500)
        })
      })
    })
  }

  function setupTwitterEmbeds() {
    const twitterEmbeds = document.querySelectorAll('.twitter-embed')
    if (twitterEmbeds.length > 0) {
      const script = document.createElement('script')
      script.src = 'https://platform.twitter.com/widgets.js'
      script.async = true
      script.charset = 'utf-8'
      document.body.appendChild(script)
    }
  }

  // Worldページ: 軌道アイコンクリックで詳細パネル切り替え
  function setupWorldPlatformMap() {
    const planets = document.querySelectorAll<HTMLElement>('.world-planet')
    const detailCards = document.querySelectorAll<HTMLElement>('.world-detail-card')
    if (planets.length === 0) return

    function selectPlatform(id: string | null) {
      planets.forEach(p => {
        p.classList.toggle('active', p.getAttribute('data-platform') === id)
      })
      detailCards.forEach(card => {
        card.classList.toggle('active', card.getAttribute('data-detail') === id)
      })
    }

    planets.forEach(planet => {
      planet.addEventListener('click', () => {
        const id = planet.getAttribute('data-platform')
        const wasActive = planet.classList.contains('active')
        selectPlatform(wasActive ? null : id)
      })
    })

    document.addEventListener('click', (e) => {
      if (!(e.target as HTMLElement).closest('.world-planet') && !(e.target as HTMLElement).closest('.world-detail-card')) {
        selectPlatform(null)
      }
    })

    // Show first platform by default
    const firstId = planets[0]?.getAttribute('data-platform')
    if (firstId) selectPlatform(firstId)
  }

  function setupGalleryRow(row: HTMLElement) {
    const track = row.firstElementChild
    if (!(track instanceof HTMLElement)) return

    // 同じ作品列を2組並べたうちの1組が1周。逆再生の列も指と同じ方向に動かす。
    const moveBy = (pixels: number) => {
      const animation = track.getAnimations()[0]
      const timing = animation?.effect?.getTiming()
      if (!timing) {
        // 動きを減らす設定とキーボード操作時は複製を隠して通常のスクロールにする。
        row.scrollLeft += pixels
        return
      }
      const duration = Number(timing.duration)
      const direction = timing.direction === 'reverse' ? -1 : 1
      const delta = direction * pixels * duration / (track.offsetWidth / 2)
      animation.currentTime = (Number(animation.currentTime) + delta) % duration + duration
    }

    row.addEventListener('wheel', event => {
      if (event.ctrlKey) return
      const shiftWheel = event.shiftKey && !event.deltaX
      if (!shiftWheel && Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
        : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? row.clientWidth : 1
      event.preventDefault()
      moveBy((shiftWheel ? event.deltaY : event.deltaX) * unit)
    }, { passive: false })

    let pointer: { id: number; x: number; y: number } | undefined
    let dragged = false
    row.addEventListener('dragstart', event => event.preventDefault())
    row.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return
      dragged = false
      if (event.pointerType === 'touch' && !track.getAnimations().length) return
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY }
      event.target.setPointerCapture(event.pointerId)
    })
    row.addEventListener('pointermove', event => {
      if (pointer?.id !== event.pointerId) return
      // scrollLeft が整数に丸められる環境でも、細かな移動を取りこぼさない。
      const dx = Math.round(pointer.x) - Math.round(event.clientX)
      if (!dragged) {
        if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(pointer.y - event.clientY)) return
        dragged = true
        row.setAttribute('data-dragging', '')
      }
      moveBy(dx)
      pointer.x = event.clientX
    })
    row.addEventListener('lostpointercapture', event => {
      if (pointer?.id !== event.pointerId) return
      pointer = undefined
      row.removeAttribute('data-dragging')
    })
    // ドラッグ終了時のクリックだけを抑止し、タップとキーボード操作は通す。
    row.addEventListener('click', event => {
      if (!dragged || event.detail === 0) return
      event.preventDefault()
      event.stopPropagation()
    }, true)
    row.addEventListener('focusin', event => {
      if (!(event.target instanceof HTMLElement) || !event.target.matches(':focus-visible')) return
      const card = event.target.closest('.nk-fan-card') ?? event.target
      card.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
    })
  }

  function setupCharacterFanArt() {
    const section = document.querySelector<HTMLElement>('.nk-fan-art')
    const button = section?.querySelector<HTMLButtonElement>('.nk-fan-art__pause')
    if (!section || !button) return

    button.addEventListener('click', () => {
      const paused = section.toggleAttribute('data-paused')
      button.ariaLabel = (paused ? button.dataset.resume : button.dataset.pause) ?? ''
    })
  }

  function setupFanGalleryInfiniteScroll() {
    const list = document.querySelector<HTMLElement>('[data-fan-gallery-list]')
    const sentinel = document.querySelector<HTMLElement>('[data-fan-gallery-sentinel]')
    const template = document.querySelector<HTMLTemplateElement>('[data-fan-gallery-remaining]')
    if (!list || !sentinel || !template) return
    const remaining = template.content
    if (!('IntersectionObserver' in window)) {
      list.appendChild(remaining)
      sentinel.remove()
      return
    }

    const pageSize = Number(template.dataset.fanGalleryPageSize || 24)
    const renderBatch = () => {
      // SSRと同一のカードを移し、画像・作者リンク・拡大表示の属性を揃える。
      for (let i = 0; i < pageSize && remaining.firstElementChild; i++) {
        list.appendChild(remaining.firstElementChild)
      }

      if (!remaining.firstElementChild) {
        sentinel.remove()
        observer.disconnect()
        return
      }
      // sentinelが読み込み後も画面内に留まり続けると、交差状態が変化しないため
      // 次の通知が発火しない（IntersectionObserverの既知の制約）。
      // unobserve→observeで呼び出し時点の交差状態を強制的に再判定させる。
      observer.unobserve(sentinel)
      observer.observe(sentinel)
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        renderBatch()
      }
    }, { rootMargin: '600px 0px' })

    observer.observe(sentinel)
  }

  type AiNewsItem = {
    id: string
    url: string
    title: string
    title_en: string | null
    source_name: string | null
    source_domain: string | null
    published_at: string | null
    summary: string
    summary_en: string | null
    nike_comment: string
    nike_comment_en: string | null
    category: string
    tags: string[]
    language: string
  }

  function setupAiNewsInfiniteScroll() {
    const list = document.querySelector<HTMLElement>('[data-ai-news-list]')
    const sentinel = document.querySelector<HTMLElement>('[data-ai-news-sentinel]')
    if (!list || !sentinel || !('IntersectionObserver' in window)) return

    const pageSize = 10
    const locale = document.documentElement.lang === 'en' ? 'en' : 'ja'
    let offset = Number(list.dataset.aiNewsNextOffset || pageSize)
    const excludedIds = list.dataset.aiNewsExcludedIds || ''
    let loading = false
    let hasMore = true

    const categoryLabels: Record<string, Record<string, string>> = {
      ja: {
        ai_character: 'AIキャラ',
        aituber: 'AITuber',
        ai_vtuber: 'AI VTuber',
        ai_avatar: 'AIアバター',
        virtual_influencer: 'AIインフルエンサー',
        ai_companion: 'AIコンパニオン',
        tooling: '開発ツール',
        business: 'ビジネス',
        research: '研究',
        culture: 'カルチャー',
      },
      en: {
        ai_character: 'AI Character',
        aituber: 'AITuber',
        ai_vtuber: 'AI VTuber',
        ai_avatar: 'AI Avatar',
        virtual_influencer: 'AI Influencer',
        ai_companion: 'AI Companion',
        tooling: 'Tools',
        business: 'Business',
        research: 'Research',
        culture: 'Culture',
      },
    }

    const escapeHtml = (value: string) => value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')

    const formatDate = (value: string | null) => {
      const dateKey = formatDateKey(value)
      if (dateKey === 'unknown') return locale === 'ja' ? '公開日不明' : 'Unknown date'
      return new Date(`${dateKey}T12:00:00Z`).toLocaleDateString(locale === 'ja' ? 'ja-JP' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
      })
    }

    const formatDateKey = (value: string | null) => {
      if (!value) return 'unknown'
      const datePart = value.match(/^(\d{4}-\d{2}-\d{2})/)?.[1]
      if (datePart) return datePart
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return 'unknown'
      return date.toISOString().slice(0, 10)
    }

    const formatDateHeading = (dateKey: string) => {
      if (dateKey === 'unknown') return locale === 'ja' ? '公開日不明' : 'Unknown date'
      return formatDate(`${dateKey}T00:00:00+09:00`)
    }

    const dateGroupHref = (dateKey: string) => {
      return locale === 'ja'
        ? `/ai-news/daily/${dateKey}`
        : `/ai-news/daily/${dateKey}?lang=en`
    }

    const getHost = (item: AiNewsItem) => {
      if (item.source_name) return item.source_name
      if (item.source_domain) return item.source_domain
      try {
        return new URL(item.url).hostname
      } catch {
        return locale === 'ja' ? '出典不明' : 'Unknown source'
      }
    }

    const getLanguageLabel = (item: AiNewsItem) => {
      const language = item.language?.toLowerCase() || 'ja'
      try {
        const displayNames = new Intl.DisplayNames([locale === 'ja' ? 'ja-JP' : 'en-US'], { type: 'language' })
        return displayNames.of(language) || language.toUpperCase()
      } catch {
        return language.toUpperCase()
      }
    }

    const getPetAnimation = (index: number) => ['waving', 'review', 'running', 'jumping'][index % 4]
    const displayTitle = (item: AiNewsItem) => locale === 'en' && item.title_en ? item.title_en : item.title
    const displaySummary = (item: AiNewsItem) => locale === 'en' && item.summary_en ? item.summary_en : item.summary
    const displayNikeComment = (item: AiNewsItem) => locale === 'en' && item.nike_comment_en ? item.nike_comment_en : item.nike_comment

    const renderArticle = (item: AiNewsItem, index: number) => {
      return `
        <article class="glass-panel ai-news-card p-6 md:p-7">
          <p class="ai-news-category">${escapeHtml(categoryLabels[locale][item.category] || item.category)}</p>
          <h3 class="text-2xl font-black leading-tight text-gray-900 md:text-3xl">${escapeHtml(displayTitle(item))}</h3>
          <p class="mt-4 whitespace-pre-wrap text-base leading-relaxed text-gray-700">${escapeHtml(displaySummary(item))}</p>
          <div class="nike-comment-wrap mt-5">
            <div class="grid gap-4 md:grid-cols-[1fr_112px] md:items-end">
              <div class="nike-comment-bubble">
                <div class="mb-2 flex items-center gap-2 text-sm font-bold text-purple-700">
                  <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>
                  <span>${locale === 'ja' ? 'AIニケちゃんのコメント' : 'AI Nike Chan comment'}</span>
                </div>
                <div class="nike-comment-body">
                  <div class="nike-comment-pet-slot nike-comment-pet-slot-mobile">
                    <div class="nike-news-pet nike-news-pet-${getPetAnimation(index)}" role="img" aria-label="${locale === 'ja' ? '話しているAIニケちゃん' : 'AI Nike Chan speaking'}"></div>
                  </div>
                  <p class="text-sm leading-relaxed text-gray-700 md:text-base">${escapeHtml(displayNikeComment(item))}</p>
                </div>
              </div>
              <div class="nike-comment-pet-slot nike-comment-pet-slot-desktop">
                <div class="nike-news-pet nike-news-pet-${getPetAnimation(index)}" role="img" aria-label="${locale === 'ja' ? '話しているAIニケちゃん' : 'AI Nike Chan speaking'}"></div>
              </div>
            </div>
          </div>
          <div class="ai-news-foot">
            <div class="ai-news-meta flex flex-wrap items-center text-xs font-semibold text-gray-500">
              <span>${escapeHtml(getHost(item))}</span>
              <span>${escapeHtml(getLanguageLabel(item))}</span>
              <span class="inline-flex items-center gap-1">
                <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
                ${escapeHtml(formatDate(item.published_at))}
              </span>
            </div>
            <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="ai-news-read">
              ${locale === 'ja' ? '記事を読む' : 'Read article'}
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>
            </a>
          </div>
        </article>
      `
    }

    const getOrCreateDateGroup = (dateKey: string) => {
      const selector = `[data-ai-news-date-group="${CSS.escape(dateKey)}"]`
      let group = list.querySelector<HTMLElement>(selector)
      if (!group) {
        const headingContent = dateKey === 'unknown'
          ? escapeHtml(formatDateHeading(dateKey))
          : `<a href="${escapeHtml(dateGroupHref(dateKey))}" class="ai-news-date-heading-link">${escapeHtml(formatDateHeading(dateKey))}</a>`
        list.insertAdjacentHTML('beforeend', `
          <section class="ai-news-date-group" data-ai-news-date-group="${escapeHtml(dateKey)}">
            <h2 class="ai-news-date-heading">${headingContent}</h2>
            <div class="space-y-5" data-ai-news-date-items></div>
          </section>
        `)
        group = list.querySelector<HTMLElement>(selector)
      }
      return group?.querySelector<HTMLElement>('[data-ai-news-date-items]') || list
    }

    const loadMore = async () => {
      if (loading || !hasMore) return
      loading = true
      sentinel.textContent = locale === 'ja' ? 'さらに読み込み中...' : 'Loading more...'
      try {
        const params = new URLSearchParams({
          offset: String(offset),
          limit: String(pageSize),
        })
        if (excludedIds) params.set('exclude', excludedIds)
        const response = await fetch(`/api/ai-news?${params.toString()}`, {
          headers: { Accept: 'application/json' },
        })
        if (!response.ok) throw new Error(`AI news API returned ${response.status}`)
        const data = await response.json() as { items?: AiNewsItem[]; hasMore?: boolean; nextOffset?: number }
        const items = Array.isArray(data.items) ? data.items : []
        if (items.length) {
          items.forEach((item, index) => {
            const dateGroup = getOrCreateDateGroup(formatDateKey(item.published_at))
            dateGroup.insertAdjacentHTML('beforeend', renderArticle(item, offset + index))
          })
        }
        offset = Number(data.nextOffset || offset + items.length)
        list.dataset.aiNewsNextOffset = String(offset)
        hasMore = Boolean(data.hasMore)
        if (!hasMore) {
          sentinel.textContent = ''
          sentinel.setAttribute('hidden', 'true')
          observer.disconnect()
        }
      } catch (error) {
        console.error('Failed to load more AI news', error)
        sentinel.textContent = locale === 'ja' ? '追加読み込みに失敗しました。' : 'Failed to load more.'
      } finally {
        loading = false
      }
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        void loadMore()
      }
    }, { rootMargin: '600px 0px' })

    observer.observe(sentinel)
  }

  // DOMContentLoaded で各種セットアップを実行
  document.addEventListener('DOMContentLoaded', () => {
    setupProfileToggle()
    setupTranscriptToggle()
    setupTabs()
    setupCopyButtons()
    setupLicenseCopyButton() // ライセンスコピーボタン
    setupBlogMonthTabs()
    setupCategoryTabs()
    setupTechBlogPagination()
    setupNikeLogChart() // NikeLogチャートの初期化を追加
    setupBlogDetailHydration() // BlogDetailV3 をハイドレート
    setupHeaderDropdowns() // Header: 各ドロップダウン
    setupMobileMenu() // Header: モバイルメニュー
    setupLanguageSwitcher() // 言語切り替え
    setupAITuberChatEmbed() // 初期表示で会話欄へフォーカスが飛ぶのを防止
    setupHomeHero() // トップ: ヘッダーの重なりと立ち絵の追従
    setupCharacterTabs() // トップ: キャラクター切り替え
    setupTutorialTabs() // チュートリアルページの画像/動画タブ切り替え
    setupVideoModeToggle() // 動画チュートリアルの切り替え
    setupVideoToolToggle() // 動画生成ツール切り替え
    setupCodeCopyButtons() // コードブロックコピーボタン
    setupShareButtons() // 記事シェアボタン
    setupMarkdownCopyButton() // Markdownコピーボタン
    setupTwitterEmbeds() // Twitter埋め込みウィジェット
    setupWorldPlatformMap() // Worldページ放射状プラットフォームマップ
    setupAiNewsInfiniteScroll() // AIニュース無限スクロール
    document.querySelectorAll<HTMLElement>('[data-gallery-row]').forEach(setupGalleryRow)
    setupCharacterFanArt()
    setupFanGalleryInfiniteScroll() // ファンアートギャラリー無限スクロール
  })
}

// アプリケーションのブートストラップを実行
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      bootstrap()
    })
  } else {
    bootstrap()
  }
}
