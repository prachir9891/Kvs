import React from 'react';
import { RecoveryHeader, RecoveryFooter } from '../Recovery/SiteChrome.jsx';
import BackToTop from '../BackToTop.jsx';
import Blogs from './Blogs.jsx';
import BlogSideBar from './BlogSideBar.jsx';
import HeroNews from './HeroNews.jsx';

function News() {
    return (
        <>
            <RecoveryHeader />
            <main className="recovery-inner recovery-resources-page">
            <HeroNews
                title="Blogs"
                /*breadcrumb={[
                    { link: '/', title: 'home' },
                    { link: '/news', title: 'Blogs' },
                ]}*/
            />
            <section className="blogpage-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8 col-md-7">
                            <Blogs />
                        </div>
                        <div className="col-lg-4 col-md-5">
                            <BlogSideBar />
                        </div>
                    </div>
                </div>
            </section>
            </main>
            <RecoveryFooter />
            <BackToTop className="recovery-resources-back-to-top" />
        </>
    );
}

export default News;
