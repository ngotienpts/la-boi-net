document.addEventListener("DOMContentLoaded", function () {
    // Tập hợp tất cả các phần tử cần sử dụng
    const backTop = document.querySelector("#back-top");


    // xử lý sự kiện show search desk
    function handleShowSearchDesk() {
        const searchDesks = document.querySelectorAll('.js__searchDesk');
        if (searchDesks.length === 0) return;

        let activeContent = null;
        let activeInput = null;

        searchDesks.forEach((item) => {
            const searchIconDesk = item.querySelector('.js__searchIconDesk');
            const searchContentDesk = item.querySelector('.js__searchContentDesk');
            const searchInputDesk = item.querySelector('.js__searchInputDesk');

            // Bỏ qua nếu thiếu 1 trong các phần tử cần thiết
            if (!searchIconDesk || !searchContentDesk) return;

            searchIconDesk.addEventListener('click', (event) => {
                // Ngăn chặn sự kiện click lan ra ngoài document
                event.stopPropagation();

                const isActive = searchContentDesk.classList.contains('active');

                if (isActive) {
                    // Nếu đang mở -> Đóng lại và xóa nội dung input
                    searchContentDesk.classList.remove('active');
                    if (searchInputDesk) searchInputDesk.value = '';
                    activeContent = null;
                    activeInput = null;
                } else {
                    // Nếu khung tìm kiếm khác đang mở -> Đóng khung đó trước
                    if (activeContent) {
                        activeContent.classList.remove('active');
                        if (activeInput) activeInput.value = '';
                    }

                    // Mở khung hiện tại
                    searchContentDesk.classList.add('active');
                    if (searchInputDesk) searchInputDesk.focus();

                    activeContent = searchContentDesk;
                    activeInput = searchInputDesk;
                }
            });

            // Ngăn sự kiện click bên trong khung search (ví dụ khi gõ text) làm đóng khung
            searchContentDesk.addEventListener('click', (event) => {
                event.stopPropagation();
            });
        });

        // Lắng nghe sự kiện click ra ngoài màn hình
        document.addEventListener('click', () => {
            if (activeContent) {
                activeContent.classList.remove('active');
                if (activeInput) activeInput.value = '';
                activeContent = null;
                activeInput = null;
            }
        });
    }

    // xử lý sự kiện collapse
    function handleCollapse () {

        const collapseContainers = document.querySelectorAll('.js__collapseContainer');
        if (collapseContainers.length === 0) return;

        let activeItem = null;

        collapseContainers.forEach((collapseContainer) => {
            const collapseTrigger = collapseContainer.querySelector('.js__collapse');
            
            // Nếu không tìm thấy .js__collapse, bỏ qua container này
            if (!collapseTrigger) return;

            collapseTrigger.addEventListener('click', (event) => {
                // Ngăn chặn sự kiện click lan ra ngoài document
                event.stopPropagation();

                // Nếu container hiện tại đang mở -> Đóng lại
                if (activeItem === collapseContainer) {
                    collapseContainer.classList.remove('active');
                    activeItem = null;
                    return;
                }

                // Nếu có container khác đang mở -> Đóng container đó
                if (activeItem) {
                    activeItem.classList.remove('active');
                }

                // Mở container được click
                collapseContainer.classList.add('active');
                activeItem = collapseContainer;
            });
        });

        // Lắng nghe sự kiện click trên toàn bộ trang
        document.addEventListener('click', (event) => {
            // Nếu có item đang mở và vị trí click không nằm trong activeItem
            if (activeItem && !activeItem.contains(event.target)) {
                activeItem.classList.remove('active');
                activeItem = null;
            }
        });
    }

    // range filter hotel
    function rangeFilterHotel() {
        const uRangeContainers = document.querySelectorAll('.js__uRangeContainer');
        if (uRangeContainers.length === 0) return;

        uRangeContainers.forEach((uRangeContainer) => {
            const rangeInput = uRangeContainer.querySelector('.js__uRangeInput');
            const valueDisplay = uRangeContainer.querySelector('.js__uRangeMax');

            // Bỏ qua nếu thiếu input hoặc phần tử hiển thị giá
            if (!rangeInput || !valueDisplay) return;

            function updateSlider() {
                const value = Number(rangeInput.value) || 0;
                const min = Number(rangeInput.min) || 0;
                const max = Number(rangeInput.max) || 100;

                // Đảm bảo không chia cho 0 nếu min === max
                const range = max - min;
                const percentage = range > 0 ? ((value - min) / range) * 100 : 0;

                // Cập nhật background cho thanh slider
                rangeInput.style.background = `linear-gradient(to right, #145062 0%, #145062 ${percentage}%, #f5f5f5 ${percentage}%, #f5f5f5 100%)`;

                // Định dạng tiền tệ VND (Thêm 'đ' chuẩn tiếng Việt)
                const formattedValue = new Intl.NumberFormat('vi-VN').format(value);
                valueDisplay.textContent = `${formattedValue}đ`;
            }

            // Khởi tạo trạng thái ban đầu
            updateSlider();

            // Lắng nghe sự kiện kéo slider (input) và sự kiện thay đổi giá trị (change)
            rangeInput.addEventListener('input', updateSlider);
            rangeInput.addEventListener('change', updateSlider);
        });
    }

    // xử lý sự kiện để show full content detail
    function handleShowFullContentDetail() {
        const fullContentContainers = document.querySelectorAll(".js__fullContentContainer");
        
        if(fullContentContainers.length === 0) return 
        
        fullContentContainers.forEach((fullContentContainer)=>{
            
            const fullContentDetail = fullContentContainer.querySelector(".js__fullContentDetail");
            const seeFullContentContainer = fullContentContainer.querySelector(".js__seeFullContentContainer");
            const seeFullContent = fullContentContainer.querySelector(".js__seeFullContent");
            
            seeFullContent.onclick = function() {
                fullContentDetail.classList.add('full');
                seeFullContentContainer.style.display = 'none';
            }
    
            })

    }

    // xử lý sự kiện lấy ngày đến ngày về
    function handleDateRangePicker() {
        // 1. Khối chọn khoảng ngày (2 ngày)
        $('.js__range-picker').daterangepicker({
            autoUpdateInput: false,
            locale: {
                format: 'DD/MM/YYYY',
                applyLabel: 'Chọn',
                cancelLabel: 'Hủy'
            }
        }).on('apply.daterangepicker', function(ev, picker) {
            $(this).val(picker.startDate.format('DD/MM/YYYY') + ' - ' + picker.endDate.format('DD/MM/YYYY'));
        }).on('cancel.daterangepicker', function() {
            $(this).val('');
        });

        // 2. Khối chỉ chọn 1 ngày
        $('.js__single-picker').daterangepicker({
            singleDatePicker: true, // Ép giao diện hiển thị 1 lịch duy nhất
            autoUpdateInput: false,
            locale: {
                format: 'DD/MM/YYYY',
                applyLabel: 'Chọn',
                cancelLabel: 'Hủy'
            }
        }).on('apply.daterangepicker', function(ev, picker) {
            $(this).val(picker.startDate.format('DD/MM/YYYY')); // Chỉ lấy startDate
        }).on('cancel.daterangepicker', function() {
            $(this).val('');
        });
    }


    // Khởi tạo slider với một item
    function initSliderOneItems() {
        const oneSlides = document.querySelectorAll(".js__oneSlidesContainer");
        if (oneSlides) {
            oneSlides.forEach((item) => {
                var slider = item.querySelector(".js__oneSlide");
                var next = item.querySelector(".swiper-button-next");
                var prev = item.querySelector(".swiper-button-prev");
                var pagi = item.querySelector(".swiper-pagination");

                new Swiper(slider, {
                    slidesPerView: 1,
                    spaceBetween: 10,
                    slidesPerGroup: 1,
                    navigation: {
                        nextEl: next || null,
                        prevEl: prev || null,
                    },
                    pagination: {
                        el: pagi,
                        clickable: true,
                    },
                    // autoplay: {
                    //     delay: 3000,
                    //     disableOnInteraction: false,
                    // },
                });
            });
        }
    }
    // khởi tạo slider với 2 item
    function initSliderTwoItems() {
        const twoSlides = document.querySelectorAll(".js__twoSlidesContainer");
        if (twoSlides) {
            twoSlides.forEach((item) => {
                var slider = item.querySelector(".js__twoSlide");
                var next = item.querySelector(".swiper-button-next");
                var prev = item.querySelector(".swiper-button-prev");
                var pagi = item.querySelector(".swiper-pagination");
                new Swiper(slider, {
                    slidesPerView: 1.3,
                    spaceBetween: 15,
                    slidesPerGroup: 1,
                    navigation: {
                        nextEl: next || null,
                        prevEl: prev || null,
                    },
                    pagination: {
                        el: pagi || null,
                        clickable: true,
                    },
                    // autoplay: {
                    //     delay: 3000,
                    //     disableOnInteraction: false,
                    // },
                    breakpoints: {
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 2,
                            spaceBetween: 24,
                        }
                    },
                });
            });
        }
    }
    // khởi tạo slider với 3 item
    function initSliderThreeItems() {
        const threeSlides = document.querySelectorAll(".js__threeSlidesContainer");
        if (threeSlides) {
            threeSlides.forEach((item) => {
                var slider = item.querySelector(".js__threeSlide");
                var next = item.querySelector(".swiper-button-next");
                var prev = item.querySelector(".swiper-button-prev");
                var pagi = item.querySelector(".swiper-pagination");
                new Swiper(slider, {
                    slidesPerView: 1.3,
                    spaceBetween: 15,
                    slidesPerGroup: 1,
                    navigation: {
                        nextEl: next || null,
                        prevEl: prev || null,
                    },
                    pagination: {
                        el: pagi || null,
                        clickable: true,
                    },
                    // autoplay: {
                    //     delay: 3000,
                    //     disableOnInteraction: false,
                    // },
                    breakpoints: {
                        768: {
                            slidesPerView: 1.5,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 24,
                        }
                    },
                });
            });
        }
    }
    // khởi tạo slider với 4 item
    function initSliderFourItems() {
        const fourSlides = document.querySelectorAll(".js__fourSlidesContainer");
        if (fourSlides) {
            fourSlides.forEach((item) => {
                var slider = item.querySelector(".js__fourSlide");
                var next = item.querySelector(".swiper-button-next");
                var prev = item.querySelector(".swiper-button-prev");
                var pagi = item.querySelector(".swiper-pagination");
                new Swiper(slider, {
                    slidesPerView: 1.3,
                    spaceBetween: 15,
                    slidesPerGroup: 1,
                    navigation: {
                        nextEl: next || null,
                        prevEl: prev || null,
                    },
                    pagination: {
                        el: pagi || null,
                        clickable: true,
                    },
                    // autoplay: {
                    //     delay: 3000,
                    //     disableOnInteraction: false,
                    // },
                    breakpoints: {
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 4,
                            spaceBetween: 24,
                        }
                    },
                });
            });
        }
    }

    // khởi tạo slider gallery picture
    function initSliderGalleryPictureItems() {
        const gallerryPictures = document.querySelectorAll(
            ".js__swiperGalleryContainerPicture"
        );
        gallerryPictures.forEach((item) => {
            var sliderLarge = item.querySelector(".js__swiperGalleryLarge");
            var sliderSmall = item.querySelector(".js__swiperGallerySmall");
            var next = item.querySelector(".swiper-button-next");
            var prev = item.querySelector(".swiper-button-prev");

            var small = new Swiper(sliderSmall, {
                spaceBetween: 10,
                slidesPerView: 4,
                slidesPerGroup: 1,
                freeMode: true,
                watchSlidesProgress: true,
                breakpoints: {
                    640: {
                        slidesPerView: 4,
                        spaceBetween: 15,
                    },
                    768: {
                        slidesPerView: 4,
                        spaceBetween: 15,
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 20,
                    },
                    1200: {
                        slidesPerView: 4,
                        spaceBetween: 20,
                    },
                },
            });
            var large = new Swiper(sliderLarge, {
                spaceBetween: 10,
                slidesPerView: 1,
                slidesPerGroup: 1,
                navigation: {
                    nextEl: next || null,
                    prevEl: prev || null,
                },
                thumbs: {
                    swiper: small,
                },
            });

        });
    }

     // xử lý sự kiện active
    function handleActiveElement() {
        const activeContainers = document.querySelectorAll('.js__activeContainer')
        if (activeContainers.length === 0) return;
        
        
        activeContainers.forEach((activeContainer)=>{
            
            const activeElements = activeContainer.querySelectorAll('.js__activeItem')
            
            if (activeElements.length === 0) return;

            activeElements.forEach((activeElement)=>{

                activeElement.onclick = function() {
                    activeContainer.querySelector('.js__activeItem.active').classList.remove('active')
                    this.classList.add('active');
                }
            })
           
        })
    }
     // xử lý sự kiện chuyển tab
    function handleChangeTab () {
        const changTabs = document.querySelectorAll('.js__changeTab')

        if (changTabs.length === 0) return;

        changTabs.forEach((changTab)=>{
            const tabs = changTab.querySelectorAll(".js__tabItem");
            const panes = changTab.querySelectorAll(".js__tabPane");

            tabs.forEach((tab,index)=>{
                tab.onclick = function() {
                    pane = panes[index]

                    changTab.querySelector('.js__tabItem.active').classList.remove('active')
                    changTab.querySelector('.js__tabPane.active').classList.remove('active')

                    this.classList.add('active')
                    pane.classList.add('active')
                }
            })
        })
    }
    


    // xử lý sự kiện show menu mobile
    function handleMenuMobile () {
        // show menu
        const bod = document.querySelector('body')
        const clickShowMenuMbs = document.querySelectorAll('.js__clickShowMenuMb');
        const closeSubMenuMb = document.querySelector('.js__closeSubMenuMb');
        const subMenuMb = document.querySelector('.js__subMenuMb');

        if(clickShowMenuMbs.length === 0 && !closeSubMenuMb) return;
        clickShowMenuMbs.forEach((clickShowMenuMb)=>{
            clickShowMenuMb.onclick = function() {
                subMenuMb.classList.add('active');
                bod.classList.add('hidden')
            }
        })
        closeSubMenuMb.onclick = function(){
            subMenuMb.classList.remove('active');
            bod.classList.remove('hidden')
        }

        const subMenuMbContainers = document.querySelectorAll('.js__subMenuMbContainer');

        if (subMenuMbContainers.length === 0 ) return;
        
        subMenuMbContainers.forEach((subMenuMbContainer)=>{

            const subMenuMbItems = subMenuMbContainer.querySelectorAll('.js__subMenuMbItem');
            const subMenuMbDropdowns = subMenuMbContainer.querySelectorAll('.js__subMenuMbDropdown');
            
            if (subMenuMbItems.length === 0 ) return;
            
            subMenuMbItems.forEach((subMenuMbItem)=>{
                const showSubMenuMbItem = subMenuMbItem.querySelector('.js__showSubMenuMbItem');
                
                if(!showSubMenuMbItem) return

                showSubMenuMbItem.onclick = function() {
                    subMenuMbItem.classList.toggle('active')
                }
            });

            if (subMenuMbDropdowns.length === 0 ) return;

            subMenuMbDropdowns.forEach((subMenuMbDropdown)=>{
                const showSubMenuMbDropdown = subMenuMbDropdown.querySelector('.js__showSubMenuMbDropdown');
                
                if(!showSubMenuMbDropdown) return

                showSubMenuMbDropdown.onclick = function() {
                    subMenuMbDropdown.classList.toggle('active')
                }
            });

            

        });

    }



    // Xử lý sự kiện show search mb
    function handleShowSearchMb() {
        const searchMbs = document.querySelectorAll(".js__searchMb");
        if (searchMbs.length === 0) return;
        searchMbs.forEach((searchMb) => {
            var closeSearchMb =
                document.querySelector(".js__closeSearchMb");
            var formSearchMb = document.querySelector(".js__formSearchMb");
            const focusElement =
                formSearchMb.querySelector(".js__focusSearchMb");
            searchMb.onclick = function () {
                formSearchMb.classList.add("active");
                focusElement.focus();
                
            };
            closeSearchMb.onclick = function () {
                formSearchMb.classList.remove("active");
                focusElement.value = "";
            };
        });
    }

    // xử lý sự kiện để show popupLogin
    function handleShowPopupLogin() {
        const showPopupLogins = document.querySelectorAll(".js__showPopupLogin");
        const popupLoginContainer = document.querySelector(".js__popupLoginContainer");

        if(popupLoginContainer && showPopupLogins) {

            const popupLogin = popupLoginContainer.querySelector(".js__popupLogin");
            const closePopupLogin = popupLoginContainer.querySelector(".js__closePopupLogin");
            const overlay = popupLoginContainer.querySelector(".js__overlay");
            
            if (showPopupLogins.length === 0) return;

                
            showPopupLogins.forEach((showPopupLogin)=>{

                showPopupLogin.onclick = function() {
                    popupLogin.classList.add('active')
                    overlay.classList.add('active')
                    document.querySelector("body").style.overflow = "hidden";
                }
    
                closePopupLogin.onclick = function () {
                    document.querySelector("body").style.overflow = "auto";
                    popupLogin.classList.remove('active')
                    overlay.classList.remove('active')
                    loginForm.classList.add('active')
                    registerForm.classList.remove('active')
                    forgotForm.classList.remove('active')
                };
    
                overlay.onclick = function () {
                    this.classList.remove("active");
                    document.querySelector("body").style.overflow = "auto";
                    popupLogin.classList.remove('active');
                    loginForm.classList.add('active')
                    registerForm.classList.remove('active')
                    forgotForm.classList.remove('active')
                };

                // change form login register forgot
                const loginContainerForm = document.querySelector(".js__loginContainerForm");

                if(!loginContainerForm) return

                const loginForm = loginContainerForm.querySelector('.js__loginForm')
                const registerForm = loginContainerForm.querySelector('.js__registerForm')
                const forgotForm = loginContainerForm.querySelector('.js__forgotForm')

                const loginBtn = registerForm.querySelector('.js__loginBtn')
                const registerBtn = loginForm.querySelector('.js__registerBtn')
                const forgotBtn = loginForm.querySelector('.js__forgotBtn')
                
                // login
                registerBtn.onclick = function() {
                    loginForm.classList.remove('active')
                    registerForm.classList.add('active')
                    forgotForm.classList.remove('active')
                }
                // register
                loginBtn.onclick = function() {
                    registerForm.classList.remove('active')
                    loginForm.classList.add('active')
                }
                // forgot
                forgotBtn.onclick = function() {
                    loginForm.classList.remove('active')
                    forgotForm.classList.add('active')
                }
            })

            
        }
        
        
    }

    // xử lý sự kiện để show popup
    function handleShowPopup() {
        const popupContainers = document.querySelectorAll(".js__popupContainer");
        
        if(popupContainers.length === 0) return 
        
        popupContainers.forEach((popupContainer)=>{
            
            const showPopup = popupContainer.querySelector(".js__showPopup");
            const popupContent = popupContainer.querySelector(".js__popupContent");
            const closePopup = popupContainer.querySelector(".js__closePopup");
            const overlay = popupContainer.querySelector(".js__overlay");
            
            showPopup.onclick = function() {
                popupContent.classList.add('active')
                overlay.classList.add('active')
                document.querySelector("body").style.overflow = "hidden";
                document.querySelector("main").style.zIndex = 10000;
            }
    
            closePopup.onclick = function () {
                document.querySelector("body").style.overflow = "auto";
                document.querySelector("main").style.zIndex = 10;
                popupContent.classList.remove('active')
                overlay.classList.remove('active')
            };
    
            overlay.onclick = function () {
                this.classList.remove("active");
                document.querySelector("body").style.overflow = "auto";
                document.querySelector("main").style.zIndex = 10;
                popupContent.classList.remove('active');
            };

            })

    }
    
    // Xử lý thanh header dính
    function handleStickyHeader() {
        const stickyHeaderPC = document.querySelector(".js__stickyHeader");
        if (stickyHeaderPC) {
            const isSticky = scrollY > 300;
            stickyHeaderPC.classList.toggle("sticky", isSticky);
        }
    }

    // Xử lý sự kiện khi nhấn nút "back to top"
    function handleBackTop() {
    
        if (!backTop) return;

        backTop.onclick = function () {
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        };

    }

    // Xử lý hiển thị nút backTop dựa trên vị trí cuộn trang
    function handleBackTopVisibility() {
        if (backTop) {
            if (
                document.body.scrollTop > 300 ||
                document.documentElement.scrollTop > 300
            ) {
                backTop.style.opacity = 1;
                backTop.style.visibility = "visible";
            } else {
                backTop.style.opacity = 0;
                backTop.style.visibility = "hidden";
            }
        }
    }

    // Xử lý sự kiện khi cuộn trang
    function handleWindowScroll() {
        handleStickyHeader();
        handleBackTopVisibility()
    }

    // Khởi tạo tất cả các chức năng
    function initApp() {
        handleShowSearchDesk(); 
        handleMenuMobile();
        handleShowSearchMb();
        handleCollapse();
        handleShowFullContentDetail();
        handleShowPopup();
        handleDateRangePicker();
        handleActiveElement();
        handleChangeTab();
        // slide
        initSliderOneItems();
        initSliderTwoItems();
        initSliderThreeItems();
        initSliderFourItems();
        initSliderGalleryPictureItems();
        // end slide
        handleBackTop();
        window.addEventListener('scroll',handleWindowScroll);
        window.addEventListener('resize',handleWindowScroll);
    }

    // Bắt đầu khởi tạo ứng dụng
    initApp();
});