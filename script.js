// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add active class to navigation items on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navigation a');

    function highlightNavigation() {
        let scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavigation);

    // Add click handlers for smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Animate sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all tax regime sections
    const taxRegimes = document.querySelectorAll('.tax-regime');
    taxRegimes.forEach(regime => {
        regime.style.opacity = '0';
        regime.style.transform = 'translateY(20px)';
        regime.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(regime);
    });

    // Add print functionality
    const addPrintButton = () => {
        const header = document.querySelector('header .container');
        const printBtn = document.createElement('button');
        printBtn.textContent = 'Печать';
        printBtn.className = 'print-btn';
        printBtn.style.cssText = `
            background: white;
            color: #2c3e50;
            border: none;
            padding: 12px 30px;
            border-radius: 25px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            margin-top: 20px;
            transition: all 0.3s ease;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        `;

        printBtn.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
        });

        printBtn.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
        });

        printBtn.addEventListener('click', function() {
            window.print();
        });

        header.appendChild(printBtn);
    };

    addPrintButton();

    // Add interactive calculator for tax estimation
    const addTaxCalculator = () => {
        const calculatorSection = document.createElement('section');
        calculatorSection.className = 'tax-calculator';
        calculatorSection.id = 'calculator';
        calculatorSection.innerHTML = `
            <div style="background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <h2 style="color: #2c3e50; border-left: 5px solid #3498db; padding-left: 20px; margin-bottom: 30px;">
                    Калькулятор налогов
                </h2>
                <div style="max-width: 600px; margin: 0 auto;">
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #2c3e50;">
                            Годовой оборот (сумов):
                        </label>
                        <input type="number" id="revenue" placeholder="Введите сумму"
                            style="width: 100%; padding: 12px; border: 2px solid #bdc3c7; border-radius: 5px; font-size: 1rem;">
                    </div>
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #2c3e50;">
                            Выберите режим налогообложения:
                        </label>
                        <select id="taxRegime"
                            style="width: 100%; padding: 12px; border: 2px solid #bdc3c7; border-radius: 5px; font-size: 1rem;">
                            <option value="">-- Выберите режим --</option>
                            <option value="osn">ОСН (15% + НДС 12%)</option>
                            <option value="usn4">УСН 4% (Микрофирмы)</option>
                            <option value="usn5">УСН 5% (ИП)</option>
                        </select>
                    </div>
                    <button id="calculateBtn"
                        style="width: 100%; background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%); color: white;
                        border: none; padding: 15px; border-radius: 5px; font-size: 1.1rem; font-weight: 600;
                        cursor: pointer; transition: all 0.3s ease;">
                        Рассчитать
                    </button>
                    <div id="result" style="margin-top: 30px; padding: 20px; background: #ecf0f1; border-radius: 5px; display: none;">
                        <h3 style="color: #2c3e50; margin-bottom: 15px;">Результат расчета:</h3>
                        <div id="resultContent" style="font-size: 1.1rem; line-height: 1.8;"></div>
                    </div>
                </div>
            </div>
        `;

        const recommendationSection = document.querySelector('.recommendation-section');
        recommendationSection.parentNode.insertBefore(calculatorSection, recommendationSection);

        // Add calculator functionality
        const calculateBtn = document.getElementById('calculateBtn');
        const revenueInput = document.getElementById('revenue');
        const taxRegimeSelect = document.getElementById('taxRegime');
        const resultDiv = document.getElementById('result');
        const resultContent = document.getElementById('resultContent');

        calculateBtn.addEventListener('click', function() {
            const revenue = parseFloat(revenueInput.value);
            const regime = taxRegimeSelect.value;

            if (!revenue || revenue <= 0) {
                alert('Пожалуйста, введите корректную сумму оборота');
                return;
            }

            if (!regime) {
                alert('Пожалуйста, выберите режим налогообложения');
                return;
            }

            let tax = 0;
            let description = '';

            switch(regime) {
                case 'osn':
                    const profit = revenue * 0.2; // Assuming 20% profit margin
                    const profitTax = profit * 0.15;
                    const vat = revenue * 0.12;
                    tax = profitTax + vat;
                    description = `
                        <p><strong>Режим:</strong> ОСН</p>
                        <p><strong>Налог на прибыль (15%):</strong> ${profitTax.toLocaleString('ru-RU')} сумов</p>
                        <p><strong>НДС (12%):</strong> ${vat.toLocaleString('ru-RU')} сумов</p>
                        <p style="margin-top: 15px; padding-top: 15px; border-top: 2px solid #2c3e50;">
                            <strong style="font-size: 1.2rem; color: #e74c3c;">Общая сумма налогов:</strong>
                            <span style="font-size: 1.3rem; color: #e74c3c;">${tax.toLocaleString('ru-RU')} сумов</span>
                        </p>
                        <p style="margin-top: 10px; color: #7f8c8d; font-size: 0.9rem;">
                            * Расчет приблизительный, при условии рентабельности 20%
                        </p>
                    `;
                    break;
                case 'usn4':
                    tax = revenue * 0.04;
                    description = `
                        <p><strong>Режим:</strong> УСН 4%</p>
                        <p><strong>Годовой оборот:</strong> ${revenue.toLocaleString('ru-RU')} сумов</p>
                        <p style="margin-top: 15px; padding-top: 15px; border-top: 2px solid #2c3e50;">
                            <strong style="font-size: 1.2rem; color: #27ae60;">Единый налог:</strong>
                            <span style="font-size: 1.3rem; color: #27ae60;">${tax.toLocaleString('ru-RU')} сумов</span>
                        </p>
                        ${revenue > 1000000000 ? '<p style="color: #e74c3c; margin-top: 10px;"><strong>Внимание!</strong> Ваш оборот превышает лимит для микрофирм (1 млрд сумов)</p>' : ''}
                    `;
                    break;
                case 'usn5':
                    tax = revenue * 0.05;
                    description = `
                        <p><strong>Режим:</strong> УСН 5% (для ИП)</p>
                        <p><strong>Годовой оборот:</strong> ${revenue.toLocaleString('ru-RU')} сумов</p>
                        <p style="margin-top: 15px; padding-top: 15px; border-top: 2px solid #2c3e50;">
                            <strong style="font-size: 1.2rem; color: #27ae60;">Единый налог:</strong>
                            <span style="font-size: 1.3rem; color: #27ae60;">${tax.toLocaleString('ru-RU')} сумов</span>
                        </p>
                        ${revenue > 3000000000 ? '<p style="color: #e74c3c; margin-top: 10px;"><strong>Внимание!</strong> Ваш оборот превышает лимит для УСН (3 млрд сумов)</p>' : ''}
                    `;
                    break;
            }

            resultContent.innerHTML = description;
            resultDiv.style.display = 'block';
            resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        calculateBtn.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
        });

        calculateBtn.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    };

    addTaxCalculator();

    // Add navigation link for calculator
    const navList = document.querySelector('.navigation ul');
    const calculatorLink = document.createElement('li');
    calculatorLink.innerHTML = '<a href="#calculator">Калькулятор</a>';
    navList.insertBefore(calculatorLink, navList.children[4]);

    // Add scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
    `;

    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.opacity = '1';
        } else {
            scrollTopBtn.style.opacity = '0';
        }
    });

    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    scrollTopBtn.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 5px 20px rgba(0,0,0,0.4)';
    });

    scrollTopBtn.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    });

    // Add table responsiveness enhancement
    const table = document.querySelector('.comparison-table');
    if (table && window.innerWidth < 768) {
        const tableWrapper = table.parentElement;
        const scrollHint = document.createElement('div');
        scrollHint.textContent = '← Прокрутите таблицу →';
        scrollHint.style.cssText = `
            text-align: center;
            padding: 10px;
            background: #fff3cd;
            color: #856404;
            font-size: 0.9rem;
            margin-bottom: 10px;
            border-radius: 5px;
        `;
        tableWrapper.parentNode.insertBefore(scrollHint, tableWrapper);
    }

    console.log('Сайт загружен успешно! Режимы налогообложения Узбекистана');
});
