import React from 'react'
import { Link } from 'react-router-dom'

function Categories() {
    return (
        <>
            <div className="col-lg-2 col-md-3 primary-sidebar sticky-sidebar sidebar-left order-2 order-md-1">
                {/* Widget Categories */}
                <div className="sidebar-widget widget_categories border-radius-10 bg-white mb-30">
                    <div className="widget-header position-relative mb-15">
                        <h5 className="widget-title"><strong>Categories</strong></h5>
                    </div>
                    <ul className="font-small text-muted">
                        <li className="cat-item cat-item-2"><Link to="/newsbycategory/business">business</Link></li>
                        <li className="cat-item cat-item-3"><Link to="/newsbycategory/crime">crime</Link></li>
                        <li className="cat-item cat-item-4"><Link to="/newsbycategory/domestic">domestic</Link></li>
                        <li className="cat-item cat-item-5"><Link to="/newsbycategory/education">education</Link></li>
                        <li className="cat-item cat-item-6"><Link to="/newsbycategory/entertainment">entertainment</Link></li>
                        <li className="cat-item cat-item-7"><Link to="/newsbycategory/environment">environment</Link></li>
                        <li className="cat-item cat-item-2"><Link to="/newsbycategory/food">food</Link></li>
                        <li className="cat-item cat-item-2"><Link to="/newsbycategory/health">health</Link></li>
                        <li className="cat-item cat-item-2"><Link to="/newsbycategory/lifestyle">lifestyle</Link></li>
                        <li className="cat-item cat-item-2"><Link to="/newsbycategory/politics">politics</Link></li>
                        <li className="cat-item cat-item-3"><Link to="/newsbycategory/science">science</Link></li>
                        <li className="cat-item cat-item-4"><Link to="/newsbycategory/sports">sports</Link></li>
                        <li className="cat-item cat-item-5"><Link to="/newsbycategory/technology">technology</Link></li>
                        <li className="cat-item cat-item-6"><Link to="/newsbycategory/top">top</Link></li>
                        <li className="cat-item cat-item-7"><Link to="/newsbycategory/tourism">tourism</Link></li>
                        <li className="cat-item cat-item-2"><Link to="/newsbycategory/world">world</Link></li>
                        <li className="cat-item cat-item-2"><Link to="/newsbycategory/other">other</Link></li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Categories