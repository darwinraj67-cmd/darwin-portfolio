
import React, { Fragment } from 'react';
import { Dialog, Grid, } from '@mui/material'
import Contact from './contact';
import RelatedProject from './related';


const ProjectSingle = ({ maxWidth, open, onClose, title, pImg, psub1img1, psub1img2, }) => {


    return (
        <Fragment>
            <Dialog
                open={open}
                onClose={onClose}
                className="modalWrapper quickview-dialog"
                maxWidth={maxWidth}
            >
                <Grid className="modalBody modal-body project-modal">
                    <div className="modal-close-btn">
                        <button onClick={onClose}><i className='fa fa-close'></i></button>
                    </div>
                    <div className="wpo-project-single-area">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-lg-12 col-12">
                                <div className="wpo-project-single-wrap">
                                        <div className="wpo-project-single-item">
                                            <div className="row align-items-center mb-5">
                                                <div className="col-lg-7">
                                                    <div className="wpo-project-single-title">
                                                        <h3>{title} Project</h3>
                                                    </div>
                                                    <p>كيواي

                                                        فوليوبتاس سايت أسبيرناتشر أيوت أودايت أيوت فيوجايت, سيد كيواي كونسيكيونتشر ماجناي

                                                        دولارس أيوس كيواي راتاشن فوليوبتاتيم سيكيواي نيسكايونت. نيكيو بوررو كيوايسكيوم

                                                        ايست,كيواي دولوريم ايبسيوم كيوا دولار سايت أميت, كونسيكتيتيور,أ</p>
                                                    <p>كيواي

                                                        فوليوبتاس سايت أسبيرناتشر أيوت أودايت أيوت فيوجايت, سيد كيواي كونسيكيونتشر ماجناي

                                                        دولارس أيوس كيواي راتاشن فوليوبتاتيم سيكيواي نيسكايونت. نيكيو بوررو كيوايسكيوم

                                                        ايست,كيواي دولوريم ايبسيوم كيوا دولار سايت أميت, كونسيكتيتيور,أ</p>
                                                </div>
                                                <div className="col-lg-5">
                                                    <div className="wpo-project-single-content-des-right">
                                                        <ul>
                                                            <li>موقع :<span>7 ليك ستريت ، لندن</span></li>
                                                            <li>عميل :<span>المحيطات</span></li>
                                                            <li>شاور :<span>هاري جونسون</span></li>
                                                            <li>نوع المشروع :<span>إليتو رد فعل</span></li>
                                                            <li>مدة :<span>6 شهور</span></li>
                                                            <li>إكمال :<span>15 أبريل 2022</span></li>
                                                            <li>يشارك :<span>الإبداع ، المحفظة</span></li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="wpo-project-single-main-img">
                                                <div className="thumbnail">
                                                    <img src={pImg} alt="" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="wpo-project-single-item list-widget">
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="wpo-project-single-title">
                                                        <h3>استراتيجياتنا</h3>
                                                    </div>
                                                    <p>ايت كيواي ان إيا فوليوبتاتي

                                                        فيلايت ايسسي كيوم نايهايل موليستايا كونسيكيواتيو,فيلايليوم كيواي دولوريم أيوم فيوجايات كيو

                                                        فوليوبتاس نيولا باراياتيور؟"</p>
                                                    <ul>
                                                        <li>أبيرأم,أيكيو أبسا كيواي أب أللو أنفينتوري فيرأتاتيس</li>
                                                        <li>أيوت أودايت أيوت فيوجايت, سيد كيواي كونسيكيونتشر</li>
                                                        <li>ايبسيوم كيوا دولار سايت أميت, كونسيكتيتيور</li>
                                                        <li>يوت اينايم أد مينيما فينيام, كيواس نوستريوم</li>
                                                        <li>أيوتيم فيل أيوم أيوري ريبريهينديرايت كيواي</li>
                                                    </ul>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="wpo-project-single-item-quote">
                                                        <p>"مظهر رائع المظهر ويحول تطبيقك على الفور إلى ملف
                                                            يبحث واحد. يظهر حقًا أن المحترفين أنشأوا هذا الموضوع. جداً
                                                            سعيد بالطريقة التي يبدو بها الموضوع ".</p>
                                                        <span>روبرت - <span>موضوع أصفر</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="wpo-project-single-item">
                                            <div className="wpo-project-single-title">
                                                <h3>نهجنا</h3>
                                            </div>
                                            <p>دولاريمكيو لايودانتيوم,توتام ريم أبيرأم,أيكيو أبسا كيواي أب أللو أنفينتوري فيرأتاتيس ايت

                                                كياسي أرشيتيكتو بيتاي فيتاي ديكاتا سيونت أكسبليكابو. نيمو أنيم أبسام فوليوباتاتيم كيواي

                                                فوليوبتاس سايت أسبيرناتشر أيوت أودايت أيوت فيوجايت, سيد كيواي كونسيكيونتشر ماجناي

                                                دولارس أيوس كيواي راتاشن فوليوبتاتيم سيكيواي نيسكايونت. نيكيو بوررو كيوايسكيوم

                                                ايست,كيواي دولوريم ايبسيوم كيوا دولار سايت أميت, كونسيكتيتيور,أديبايسكاي فيلايت, سيد

                                                كيواي نون نيومكيوام اي</p>
                                        </div>
                                        <div className="wpo-project-single-gallery">
                                            <div className="row mt-4">
                                                <div className="col-md-6 col-sm-6 col-12">
                                                    <div className="wpo-p-details-img">
                                                        <img src={psub1img1} alt="" />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-12">
                                                    <div className="wpo-p-details-img">
                                                        <img src={psub1img2} alt="" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="wpo-project-single-item list-widget">
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="wpo-project-single-title">
                                                        <h3>أهداف محسوبة</h3>
                                                    </div>
                                                    <ul>
                                                        <li>أبيرأم,أيكيو أبسا كيواي أب أللو أنفينتوري فيرأتاتيس</li>
                                                        <li>أيوت أودايت أيوت فيوجايت, سيد كيواي كونسيكيونتشر</li>
                                                        <li>ايبسيوم كيوا دولار سايت أميت, كونسيكتيتيور</li>
                                                        <li>يوت اينايم أد مينيما فينيام, كيواس نوستريوم</li>
                                                        <li>أيوتيم فيل أيوم أيوري ريبريهينديرايت كيواي</li>
                                                    </ul>
                                                </div>
                                                <div className="col-lg-6 list-widget-s">
                                                    <div className="wpo-project-single-title">
                                                        <h3>نتائج</h3>
                                                    </div>
                                                    <ul>
                                                        <li>أبيرأم,أيكيو أبسا كيواي أب أللو أنفينتوري فيرأتاتيس</li>
                                                        <li>أيوت أودايت أيوت فيوجايت, سيد كيواي كونسيكيونتشر</li>
                                                        <li>ايبسيوم كيوا دولار سايت أميت, كونسيكتيتيور</li>
                                                        <li>يوت اينايم أد مينيما فينيام, كيواس نوستريوم</li>
                                                        <li>أيوتيم فيل أيوم أيوري ريبريهينديرايت كيواي</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <RelatedProject />
                                        <div className="wpo-project-single-item">
                                            <div className="wpo-project-contact-area">
                                                <div className="wpo-contact-title">
                                                    <h2>هل لديك مشروع في الاعتبار؟ دعونا نناقش</h2>
                                                    <p>تواصل معنا لترى كيف يمكننا مساعدتك في مشروعك</p>
                                                </div>
                                                <div className="wpo-contact-form-area">
                                                    <Contact />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Grid>
            </Dialog>
        </Fragment>
    );
}
export default ProjectSingle;

