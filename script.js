// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const navToggle = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const categoryCards = document.querySelectorAll('.category-card');
const discussionItems = document.querySelectorAll('.discussion-item');
const inspirationCards = document.querySelectorAll('.inspiration-card');

// Smooth scrolling function
function scrollToCategories() {
    const categoriesSection = document.getElementById('categories');
    categoriesSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Navigation functionality
function initNavigation() {
    // Active link highlighting
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            link.classList.add('active');
            
            // Get target section
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Mobile menu toggle
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close mobile menu when clicking on links
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close mobile menu when clicking outside
    if (mobileMenu) {
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // Update active link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            mobileNavLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
            const correspondingMobileLink = document.querySelector(`.mobile-nav-link[href="#${sectionId}"]`);
            if (correspondingMobileLink) {
                correspondingMobileLink.classList.add('active');
            }
        }
    });
}

// Category cards functionality
function initCategoryCards() {
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            showCategoryModal(category);
        });

        // Add hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-5px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Show category modal with detailed story
function showCategoryModal(category) {
    const stories = {
        'communication': {
            title: 'Проблемы с общением',
            story: 'Наткнулся на историю в интернете: пара постоянно ссорилась, хотя думала, что много общается. Оказалось, что они говорили слишком много, но слушали слишком мало. Каждый пытался доказать свою правоту, вместо того чтобы понять друг друга.',
            solutions: 'Активное слушание требует полного внимания и повторения услышанного. "Я-сообщения" фокусируются на ваших чувствах, а не на обвинениях. Время для разговора должно быть выделено специально, без отвлечений. Уточняющие вопросы помогают понять истинные намерения. Признание чувств партнера не означает согласие, но показывает уважение.'
        },
        'trust': {
            title: 'Потеря доверия',
            story: 'Прочитал историю: после измены человек не мог доверять никому. Потребовались месяцы, чтобы научиться снова открываться. Он закрылся от всех, боялся снова быть преданным.',
            solutions: 'Восстановление доверия начинается с малых шагов. Честность с самим собой о страхах - первый шаг к исцелению. Время необходимо для заживления ран. Новые люди не должны платить за ошибки прошлых. Работа над самооценкой укрепляет способность доверять. Профессиональная помощь может ускорить процесс. Доверие - это сознательный выбор, а не автоматическое чувство.'
        },
        'intimacy': {
            title: 'Потеря близости',
            story: 'Увидел историю: пара стала как соседи по комнате. Романтика исчезла, и они не знали, как её вернуть. Они жили вместе, но чувствовали себя одинокими.',
            solutions: 'Планирование романтических вечеров должно стать приоритетом. Маленькие жесты удивления поддерживают искру. Время наедине требует полного отключения от внешнего мира. Физическая близость включает ежедневные прикосновения. Открытое обсуждение желаний устраняет недопонимания. Новые воспоминания создают свежие эмоции.'
        },
        'conflicts': {
            title: 'Постоянные ссоры',
            story: 'Нашел историю: пара ругалась из-за каждой мелочи. Думали, что это конец, но нашли способ превратить конфликты в диалог. Они поняли, что проблема не в самих конфликтах, а в том, как они их решали.',
            solutions: 'Паузы перед ответом позволяют дать продуманную реакцию. Компромиссы создают win-win ситуации. Фокус на проблеме, а не на личности, сохраняет уважение. "Мы" вместо "ты" создает командный подход. Общие цели объединяют усилия. Прощение освобождает от груза прошлого.'
        },
        'family': {
            title: 'Семейные проблемы',
            story: 'Прочитал о ситуации: родители не принимали вторую половинку. Это создавало огромное напряжение в отношениях. Пара чувствовала себя между двух огней.',
            solutions: 'Границы с семьей защищают ваши отношения. Публичная поддержка партнера укрепляет союз. Семья не должна влиять на ваши решения. Компромиссы в семейных встречах снижают напряжение. Вы создаете новую семью, которая приоритетнее старой. Время помогает семье принять вашего партнера.'
        },
        'long-distance': {
            title: 'Отношения на расстоянии',
            story: 'Увидел историю: пара жила в разных городах и встречалась раз в месяц. Думали, что это невозможно, но нашли способы сохранить любовь. Они научились ценить каждую минуту вместе.',
            solutions: 'Регулярное время общения создает стабильность. Планирование встреч заранее дает что-то, чего ждать. Виртуальное время вместе может быть качественным. Полное доверие - основа отношений на расстоянии. Общие цели объединяют, несмотря на расстояние. Качество времени важнее его количества.'
        }
    };

    const story = stories[category];
    if (!story) return;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${story.title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="story-section">
                    <h3>История из интернета:</h3>
                    <p>${story.story}</p>
                </div>
                <div class="solutions-section">
                    <h3>Мои решения:</h3>
                    <p style="white-space: pre-line; line-height: 1.6;">${story.solutions}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn-primary" onclick="showNotification('Спасибо за интерес к моим решениям!')">Понятно</button>
                    <button class="btn-secondary" onclick="closeModal()">Закрыть</button>
                </div>
            </div>
        </div>
    `;

    // Add modal styles
    const modalStyles = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease-out;
        }
        
        .modal-content {
            background: var(--tertiary-bg);
            border: 1px solid var(--border-color);
            border-radius: var(--border-radius);
            max-width: 500px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            animation: slideIn 0.3s ease-out;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid var(--border-color);
        }
        
        .modal-header h2 {
            color: var(--primary-text);
            margin: 0;
        }
        
        .modal-close {
            background: none;
            border: none;
            color: var(--secondary-text);
            font-size: 1.5rem;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .modal-close:hover {
            color: var(--accent-color);
        }
        
        .modal-body {
            padding: 1.5rem;
        }
        
        .modal-body p {
            color: var(--secondary-text);
            margin-bottom: 1.5rem;
        }
        
        .modal-actions {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
        }
        
        .btn-primary, .btn-secondary {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: var(--border-radius);
            font-weight: 500;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .btn-primary {
            background: var(--gradient);
            color: white;
        }
        
        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow);
        }
        
        .btn-secondary {
            background: var(--accent-bg);
            color: var(--primary-text);
            border: 1px solid var(--border-color);
        }
        
        .btn-secondary:hover {
            background: var(--tertiary-bg);
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideIn {
            from { 
                opacity: 0;
                transform: translateY(-20px) scale(0.95);
            }
            to { 
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
    `;

    // Add styles to head if not already added
    if (!document.querySelector('#modal-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'modal-styles';
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(modal);

    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Close modal function
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Show full story function
function showFullStory(category) {
    const fullStories = {
        'communication': {
            title: '"Мы говорили, но не слышали друг друга"',
            fullStory: 'Наткнулся на эту историю в интернете, и она меня заинтересовала. Пара думала, что проблема в том, что они мало общаются, поэтому стали говорить еще больше. Но это только усугубило ситуацию.\n\nОказалось, что они говорили слишком много, но слушали слишком мало. Каждый пытался доказать свою правоту, вместо того чтобы понять друг друга. Они слышали слова, но не слышали чувства.\n\nКогда они поняли это, все изменилось. Они начали практиковать активное слушание, использовать "Я-сообщения" и выделять время для спокойного разговора без отвлечений.',
            solutions: [
                'Практиковать активное слушание - повторять то, что услышал',
                'Использовать "Я-сообщения" вместо обвинений',
                'Выделять время для спокойного разговора без отвлечений',
                'Задавать уточняющие вопросы вместо предположений',
                'Признавать чувства партнера, даже если не согласен'
            ]
        },
        'trust': {
            title: '"Как научиться доверять снова"',
            fullStory: 'Прочитал эту историю, и она меня заинтересовала. После предательства человек не мог доверять никому. Он закрылся от всех, боялся снова быть преданным. Потребовались месяцы, чтобы научиться снова открываться.\n\nОн понял, что жить без доверия - это не жить вообще. Доверие - это не гарантия того, что тебя не предадут, а готовность рискнуть ради возможности настоящей близости.\n\nОн начал с малого - доверять в мелочах, быть честным с самим собой о своих страхах. Постепенно он научился не наказывать новых людей за ошибки прошлых.',
            solutions: [
                'Начать с малого - доверять в мелочах',
                'Быть честным с самим собой о своих страхах',
                'Дать время на восстановление доверия',
                'Не наказывать новых людей за ошибки прошлых',
                'Работать над самооценкой и уверенностью',
                'Искать профессиональную помощь при необходимости',
                'Помнить, что доверие - это выбор, а не чувство'
            ]
        },
        'intimacy': {
            title: '"От соседей по комнате к влюбленным"',
            fullStory: 'Увидел эту историю, и она показалась мне знакомой. Пара жила вместе, но чувствовала себя одинокими. Романтика исчезла, и они не знали, как её вернуть. Они стали как соседи по комнате.\n\nПроблема была в том, что они перестали прикладывать усилия. Они думали, что любовь должна быть естественной, но забыли, что её нужно питать. Они перестали удивлять друг друга, перестали создавать особенные моменты.\n\nКогда они это поняли, все изменилось. Они начали планировать романтические вечера, удивлять друг друга маленькими жестами, проводить время наедине без гаджетов.',
            solutions: 'Планирование романтических вечеров должно стать систематическим процессом, а не спонтанным решением. Установите конкретные дни в месяце для особых мероприятий. Удивления должны быть продуманными и соответствовать интересам партнера. Время наедине требует полного отключения от внешних раздражителей - телефонов, социальных сетей, работы. Физическая близость не ограничивается интимностью, включает ежедневные прикосновения, объятия, поцелуи. Открытое обсуждение желаний устраняет недопонимания. Создание новых воспоминаний требует выхода из зоны комфорта и совместного изучения нового.'
        },
        'jealousy': {
            title: '"Когда ревность разрушает отношения"',
            fullStory: 'Нашел эту историю в интернете. Парень ревновал к каждому мужчине, с которым общалась его девушка. Он проверял её телефон, следил за ней, устраивал сцены. Это довело отношения до разрыва.\n\nРевность была основана на его собственной неуверенности и прошлом опыте. Он проецировал свои страхи на партнершу, не давая ей возможности доказать свою верность.\n\nПроблема была не в поведении девушки, а в его внутренних демонах. Он не мог доверять, потому что не доверял себе.',
            solutions: 'Ревность - это эмоция, основанная на страхе потери и неуверенности в себе. Первый шаг - признать, что проблема в вас, а не в партнере. Работайте над самооценкой через достижения, спорт, хобби. Прошлый опыт не должен определять настоящее. Установите четкие границы: что допустимо, что нет. Обсудите с партнером ваши страхи открыто. Если ревность патологическая, обратитесь к психологу. Доверие строится постепенно через маленькие шаги. Не наказывайте партнера за чужие ошибки.'
        },
        'money': {
            title: '"Деньги как причина развода"',
            fullStory: 'Прочитал историю: пара постоянно ссорилась из-за денег. Один тратил, другой экономил. Один хотел дорогие вещи, другой - накопления. Это привело к разводу.\n\nПроблема была не в деньгах, а в разных ценностях и отсутствии компромисса. Они не могли найти общий язык в финансовых вопросах.\n\nКаждый считал свою позицию правильной и не хотел уступать. Это создало постоянное напряжение в отношениях.',
            solutions: 'Финансовые разногласия решаются через открытое обсуждение ценностей и целей. Создайте общий бюджет с учетом потребностей каждого. Разделите расходы на обязательные, желательные и развлекательные. Установите лимиты на личные траты. Создайте общие финансовые цели - отпуск, покупка, накопления. Ведите учет доходов и расходов. Регулярно пересматривайте финансовый план. Уважайте разные подходы к деньгам, но найдите компромисс.'
        },
        'boredom': {
            title: '"Когда отношения стали скучными"',
            fullStory: 'Увидел историю: пара жила как по расписанию. Работа, дом, сон. Никаких сюрпризов, никаких эмоций. Они стали скучать друг с другом.\n\nПроблема была в рутине и отсутствии новых впечатлений. Они перестали развиваться как пара и как личности.\n\nОни думали, что стабильность означает скуку. Но стабильность должна быть основой для роста, а не препятствием.',
            solutions: 'Рутина убивает отношения, если не вносить в неё изменения. Планируйте новые активности еженедельно. Изучайте что-то новое вместе - язык, навык, хобби. Путешествуйте, даже если это поездка в соседний город. Создавайте традиции, но не бойтесь их нарушать. Развивайтесь как личности, делитесь новыми знаниями. Планируйте долгосрочные цели вместе. Удивляйте друг друга неожиданными поступками. Обсуждайте мечты и планы на будущее.'
        },
        'goals': {
            title: '"Разные цели в жизни"',
            fullStory: 'Нашел историю: один хотел детей, другой - карьеру. Один хотел переехать, другой - остаться. Они не могли найти компромисс.\n\nПроблема была в том, что они не обсуждали свои планы заранее. Каждый предполагал, что партнер разделяет его взгляды.\n\nКогда выяснились разногласия, было уже поздно. Они не хотели идти на компромисс в важных вопросах.',
            solutions: 'Разные цели не означают несовместимость, если есть готовность к компромиссу. Обсуждайте планы на будущее в начале отношений. Разделите цели на критичные и желательные. Найдите способы совместить разные стремления. Создайте временные рамки для достижения целей. Будьте готовы к изменениям планов. Поддерживайте партнера в его стремлениях. Ищите творческие решения для совмещения разных целей.'
        },
        'friends': {
            title: '"Когда друзья мешают отношениям"',
            fullStory: 'Прочитал историю: девушка постоянно проводила время с подругами, игнорируя парня. Это создало напряжение в отношениях.\n\nПроблема была в неправильном балансе между дружбой и отношениями. Она не понимала, что отношения требуют времени и внимания.\n\nДрузья стали приоритетом, а партнер - второстепенным. Это привело к отдалению и недопониманию.',
            solutions: 'Дружба и отношения должны сосуществовать, а не конкурировать. Установите баланс времени между друзьями и партнером. Включайте партнера в общение с друзьями иногда. Обсуждайте планы заранее, чтобы избежать конфликтов. Уважайте потребности партнера во внимании. Не позволяйте друзьям влиять на ваши отношения. Создавайте общих друзей как паре. Помните, что отношения требуют инвестиций времени и энергии.'
        }
    };

    const story = fullStories[category];
    if (!story) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content full-story-modal">
            <div class="modal-header">
                <h2>${story.title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="story-section">
                    <h3>Полная история из интернета:</h3>
                    <p style="white-space: pre-line; line-height: 1.6;">${story.fullStory}</p>
                </div>
                <div class="solutions-section">
                    <h3>Мои решения:</h3>
                    <p style="white-space: pre-line; line-height: 1.6;">${story.solutions}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn-primary" onclick="showNotification('Надеюсь, мои решения помогут!')">Понятно</button>
                    <button class="btn-secondary" onclick="closeModal()">Закрыть</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Show advice function
function showAdvice(type) {
    const advice = {
        'romantic': {
            title: 'Романтические жесты',
            tips: 'Романтика требует системного подхода, а не спонтанных действий. Оставляйте записки в местах, где партнер их не ожидает - в кармане куртки, в книге, в машине. Готовьте любимые блюда не только по праздникам, но и в обычные дни. Планируйте сюрприз-свидания заранее, учитывая интересы партнера. Подарки без повода должны быть продуманными, а не дорогими. Комплименты должны быть конкретными и искренними. Создавайте плейлисты песен, которые ассоциируются с вашими отношениями. Письма о том, что вы цените в партнере, пишите от руки и вкладывайте в них эмоции.'
        },
        'family': {
            title: 'Семейные традиции',
            tips: 'Семейные традиции создают стабильность и связь между партнерами. Еженедельный семейный ужин должен быть священным временем без телефонов и работы. Совместные прогулки укрепляют физическое и эмоциональное здоровье. Празднование маленьких побед создает позитивную атмосферу. Фотоальбомы сохраняют воспоминания и показывают историю отношений. Традиция благодарности учит ценить друг друга. Совместные путешествия расширяют кругозор и создают общие воспоминания. Ритуалы перед сном укрепляют близость и создают чувство безопасности.'
        },
        'communication': {
            title: 'Эффективное общение',
            tips: 'Эффективное общение - это навык, который нужно развивать. Техника "отражения" помогает убедиться, что вы правильно поняли партнера. Открытые вопросы стимулируют развернутые ответы. Избегание слов "всегда" и "никогда" предотвращает обобщения. Говорить о чувствах, а не о фактах, помогает избежать обвинений. Использование "мы" вместо "ты" создает ощущение команды. Паузы для обдумывания позволяют дать продуманный ответ. Конкретность в просьбах устраняет недопонимания.'
        },
        'adventures': {
            title: 'Приключения вместе',
            tips: 'Приключения не обязательно должны быть экстремальными или дорогими. Спонтанные поездки можно планировать заранее, оставляя место для импровизации. Новые виды спорта расширяют зону комфорта и создают общие достижения. Изучение новых мест в своем городе открывает его с другой стороны. Мастер-классы развивают навыки и создают общие интересы. Тематические вечера добавляют разнообразие в рутину. Совместные проекты укрепляют командную работу. Новая кухня расширяет вкусовые горизонты и создает новые воспоминания.'
        }
    };

    const adviceData = advice[type];
    if (!adviceData) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${adviceData.title}</h2>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="advice-section">
                    <h3>Мои советы:</h3>
                    <p style="white-space: pre-line; line-height: 1.6;">${adviceData.tips}</p>
                </div>
                <div class="modal-actions">
                    <button class="btn-primary" onclick="showNotification('Попробуйте эти советы!')">Понятно</button>
                    <button class="btn-secondary" onclick="closeModal()">Закрыть</button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Discussion items functionality
function initDiscussionItems() {
    discussionItems.forEach(item => {
        item.addEventListener('click', () => {
            // Add click effect
            item.style.transform = 'scale(0.98)';
            setTimeout(() => {
                item.style.transform = '';
            }, 150);
            
            // Here you would typically open a discussion thread
            showNotification('Открываем обсуждение...');
        });
    });
}

// Inspiration cards functionality
function initInspirationCards() {
    inspirationCards.forEach(card => {
        card.addEventListener('click', () => {
            const link = card.querySelector('.inspiration-link');
            if (link) {
                // Add click effect
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Adjust position for mobile
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
        notification.style.top = '80px';
        notification.style.right = '10px';
        notification.style.left = '10px';
        notification.style.maxWidth = 'none';
    }

    // Add notification styles
    const notificationStyles = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--tertiary-bg);
            border: 1px solid var(--border-color);
            border-radius: var(--border-radius);
            padding: 1rem;
            z-index: 3000;
            animation: slideInRight 0.3s ease-out;
            max-width: 400px;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--primary-text);
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--secondary-text);
            cursor: pointer;
            margin-left: auto;
            font-size: 1.2rem;
        }
        
        .notification-close:hover {
            color: var(--accent-color);
        }
        
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100%);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;

    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = notificationStyles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
}

// Scroll animations
function initScrollAnimations() {
    // Check if device supports animations (reduce motion for mobile)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 768;
    
    if (prefersReducedMotion || isMobile) {
        // Skip animations on mobile or if user prefers reduced motion
        const animatedElements = document.querySelectorAll('.category-card, .discussion-item, .inspiration-card, .stat-item');
        animatedElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
        return;
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.category-card, .discussion-item, .inspiration-card, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Header scroll effect
function initHeaderScrollEffect() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        }

        // Hide/show header on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScrollY = currentScrollY;
    });
}

// Search functionality (placeholder)
function initSearch() {
    // This would be implemented if we had a search feature
    console.log('Search functionality ready');
}

// Theme toggle (for future enhancement)
function initThemeToggle() {
    // This could be used to switch between light and dark themes
    console.log('Theme toggle ready');
}

// Performance optimization
function initPerformanceOptimizations() {
    // Lazy loading for images
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Relationships Forum initialized');
    
    // Initialize all modules
    initNavigation();
    initCategoryCards();
    initDiscussionItems();
    initInspirationCards();
    initScrollAnimations();
    initHeaderScrollEffect();
    initSearch();
    initThemeToggle();
    initPerformanceOptimizations();
    
    // Show welcome message
    setTimeout(() => {
        showNotification('Добро пожаловать в Relationships Forum! 👋');
    }, 1000);
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    // Close mobile menu if window becomes larger
    if (window.innerWidth > 768 && mobileMenu) {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Recalculate animations for new screen size
    initScrollAnimations();
});

// Export functions for global access
window.scrollToCategories = scrollToCategories;
window.startDiscussion = startDiscussion;
window.closeModal = closeModal;
window.showNotification = showNotification;
window.showFullStory = showFullStory;
window.showAdvice = showAdvice;
