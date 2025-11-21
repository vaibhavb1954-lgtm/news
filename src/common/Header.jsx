

function Header() {
    return (
        <>
            {/* Main Header */}
            <header className="main-header header-style-2 mb-40">
                <div className="header-bottom header-sticky background-white text-center">
                    <div className="scroll-progress gradient-bg-1" />
                    <div className="mobile_menu d-lg-none d-block" />
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-2 col-md-3">
                                <div className="header-logo d-none d-lg-block">
                                    <a href="index.html">
                                        <img className="logo-img d-inline" src="assets/imgs/logo.svg" alt />
                                    </a>
                                </div>
                                <div className="logo-tablet d-md-inline d-lg-none d-none">
                                    <a href="index.html">
                                        <img className="logo-img d-inline" src="assets/imgs/logo.svg" alt />
                                    </a>
                                </div>
                                <div className="logo-mobile d-block d-md-none">
                                    <a href="index.html">
                                        <img className="logo-img d-inline" src="assets/imgs/favicon.svg" alt />
                                    </a>
                                </div>
                            </div>
                            <div className="col-lg-10 col-md-9 main-header-navigation">
                                {/* Main-menu */}
                                <div className="main-nav text-left float-lg-left float-md-right">
                                    <ul className="mobi-menu d-none menu-3-columns" id="navigation">
                                        <li className="cat-item cat-item-2"><a href="#">Global Economy</a></li>
                                        <li className="cat-item cat-item-3"><a href="#">Environment</a></li>
                                        <li className="cat-item cat-item-4"><a href="#">Religion</a></li>
                                        <li className="cat-item cat-item-5"><a href="#">Fashion</a></li>
                                        <li className="cat-item cat-item-6"><a href="#">Terrorism</a></li>
                                        <li className="cat-item cat-item-7"><a href="#">Conflicts</a></li>
                                        <li className="cat-item cat-item-2"><a href="#">Scandals</a></li>
                                        <li className="cat-item cat-item-2"><a href="#">Executive</a></li>
                                        <li className="cat-item cat-item-2"><a href="#">Foreign policy</a></li>
                                        <li className="cat-item cat-item-2"><a href="#">Healthy Living</a></li>
                                        <li className="cat-item cat-item-3"><a href="#">Medical Research</a></li>
                                        <li className="cat-item cat-item-4"><a href="#">Children’s Health</a></li>
                                        <li className="cat-item cat-item-5"><a href="#">Around the World</a></li>
                                        <li className="cat-item cat-item-6"><a href="#">Ad Choices</a></li>
                                        <li className="cat-item cat-item-7"><a href="#">Mental Health</a></li>
                                        <li className="cat-item cat-item-2"><a href="#">Media Relations</a></li>
                                    </ul>
                                    <nav>
                                        <ul className="main-menu d-none d-lg-inline">
                                            <li className="menu-item-has-children">
                                                <a href="index.html"><span className="mr-15">
                                                    <ion-icon name="home-outline" />
                                                </span>Home</a>
                                                
                                            </li>
                                           
                                           
                                           
                                            <li><a href="contact.html"><span className="mr-15">
                                                <ion-icon name="mail-unread-outline" />
                                            </span>Contact</a></li>
                                        </ul>
                                        <div className="d-inline ml-50 tools-icon">
                                            <a className="red-tooltip text-danger" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Hot Topics">
                                                <ion-icon name="flame-outline" />
                                            </a>
                                            <a className="red-tooltip text-primary" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Trending">
                                                <ion-icon name="flash-outline" />
                                            </a>
                                            <a className="red-tooltip text-success" href="#" data-toggle="tooltip" data-placement="top" title data-original-title="Notifications">
                                                <ion-icon name="notifications-outline" />
                                                <span className="notification bg-success">5</span>
                                            </a>
                                        </div>
                                    </nav>
                                </div>
                                {/* Search */}
                                <form action="#" method="get" className="search-form d-lg-inline float-right position-relative mr-30 d-none">
                                    <input type="text" className="search_field" placeholder="Search" defaultValue name="s" />
                                    <span className="search-icon"><i className="ti-search mr-5" /></span>
                                </form>
                                {/* Off canvas */}
                                <div className="off-canvas-toggle-cover">
                                    <div className="off-canvas-toggle hidden d-inline-block ml-15" id="off-canvas-toggle">
                                        <ion-icon name="grid-outline" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

        </>
    )
}

export default Header