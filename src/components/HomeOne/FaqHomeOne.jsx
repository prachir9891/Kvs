import React, { useState } from "react";

function FaqHomeOne({ className }) {
  const [distributorQues, setDistributorQues] = useState(1);
  const [retailerQues, setRetailerQues] = useState(5);
  const [customerQues, setCustomerQues] = useState(9);
  const [othersQues, setOthersQues] = useState(13);

  const openDistributorQuestion = (value) => {
    setDistributorQues((prev) => (prev === value ? null : value));
  };
  const openRetailerQuestion = (value) => {
    setRetailerQues((prev) => (prev === value ? null : value));
  };
  const openCustomerQuestion = (value) => {
    setCustomerQues((prev) => (prev === value ? null : value));
  };
  const openOthersQuestion = (value) => {
    setOthersQues((prev) => (prev === value ? null : value));
  };

  return (
    <section
      className={`appie-faq-area pb-95 ${className || ""}`}
      style={{ paddingTop: "150px" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="appie-section-title text-center">
              <span className="kvs-section-eyebrow">Help &amp; Documentation</span>
              <h3 className="appie-title">Frequently asked questions</h3>
              <p>
                Answers for distributors, retailers, and customers on how KVS Solutions powers fast and secure EMI recovery.
              </p>
            </div>
          </div>
        </div>
        <div className="row">
          {/* For Distributors */}
          <div className="col-lg-6">
            <div className="faq-accordion wow fadeInRight mt-30" data-wow-duration="1500ms">
              <div
                style={{
                  background: "#2A4879",
                  color: "#ffffff",
                  padding: "12px 16px",
                  borderRadius: "6px",
                  textAlign: "center",
                  marginBottom: "20px",
                  fontWeight: "600",
                }}
              >
                <h4 style={{ margin: 0, color: "#ffffff" }}>For Distributors</h4>
              </div>

              <div className="accrodion-grp animated fadeIn faq-accrodion wow" data-wow-duration="1500ms">
                <div
                  onClick={() => openDistributorQuestion(1)}
                  className={`accrodion ${distributorQues === 1 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>What is the EMI Locking App for distributors?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: distributorQues === 1 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          The EMI Locking App allows distributors to securely manage EMI plans for their clients, locking payments to prevent defaults and ensure timely collections.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openDistributorQuestion(2)}
                  className={`accrodion ${distributorQues === 2 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How do I register as a distributor?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: distributorQues === 2 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Visit our website, fill the distributor application form, and submit necessary documents for verification.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openDistributorQuestion(3)}
                  className={`accrodion ${distributorQues === 3 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>What commissions do distributors earn?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: distributorQues === 3 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Distributors earn a percentage of the EMI collections, varying based on the plan and volume.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openDistributorQuestion(4)}
                  className={`accrodion ${distributorQues === 4 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How to access distributor support?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: distributorQues === 4 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Contact our distributor support team via email at kvslocker81@gmail.com or through the app&apos;s help section.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* For Retailer */}
          <div className="col-lg-6">
            <div className="faq-accordion wow fadeInRight mt-30" data-wow-duration="1500ms">
              <div
                style={{
                  background: "#2A4879",
                  color: "#ffffff",
                  padding: "12px 16px",
                  borderRadius: "6px",
                  textAlign: "center",
                  marginBottom: "20px",
                  fontWeight: "600",
                }}
              >
                <h4 style={{ margin: 0, color: "#ffffff" }}>For Retailer</h4>
              </div>
              <div className="accrodion-grp animated fadeIn faq-accrodion wow" data-wow-duration="1500ms">
                <div
                  onClick={() => openRetailerQuestion(5)}
                  className={`accrodion ${retailerQues === 5 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How can retailers use the EMI Locking App?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: retailerQues === 5 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Retailers can offer EMI options to customers, lock EMIs to secure payments, and manage collections through the app.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openRetailerQuestion(6)}
                  className={`accrodion ${retailerQues === 6 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>What are the benefits for retailers?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: retailerQues === 6 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Increased sales through EMI options, reduced payment defaults, and better cash flow management.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openRetailerQuestion(7)}
                  className={`accrodion ${retailerQues === 7 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How to set up EMI plans for customers?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: retailerQues === 7 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Select the product, choose EMI tenure, and lock the plan in the app to generate a secure payment link.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openRetailerQuestion(8)}
                  className={`accrodion ${retailerQues === 8 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How to handle customer EMI queries?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: retailerQues === 8 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Use the app&apos;s dashboard to view EMI status, contact support for assistance, or guide customers through the app.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* For Customers */}
          <div className="col-lg-6">
            <div className="faq-accordion wow fadeInRight mt-30" data-wow-duration="1500ms">
              <div
                style={{
                  background: "#2A4879",
                  color: "#ffffff",
                  padding: "12px 16px",
                  borderRadius: "6px",
                  textAlign: "center",
                  marginBottom: "20px",
                  fontWeight: "600",
                }}
              >
                <h4 style={{ margin: 0, color: "#ffffff" }}>For Customers</h4>
              </div>
              <div className="accrodion-grp animated fadeIn faq-accrodion wow" data-wow-duration="1500ms">
                <div
                  onClick={() => openCustomerQuestion(9)}
                  className={`accrodion ${customerQues === 9 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>What is EMI Locking?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: customerQues === 9 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          EMI Locking secures your installment payments, preventing changes or defaults once the plan is locked.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openCustomerQuestion(10)}
                  className={`accrodion ${customerQues === 10 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How to apply for an EMI?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: customerQues === 10 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Choose your product at a retailer, select EMI option, provide details, and complete verification to lock the plan.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openCustomerQuestion(11)}
                  className={`accrodion ${customerQues === 11 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How to lock my EMI plan?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: customerQues === 11 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          After approval, confirm the plan in the app or via the link sent by the retailer to lock your EMI.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openCustomerQuestion(12)}
                  className={`accrodion ${customerQues === 12 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>What if I need to change my plan?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: customerQues === 12 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Contact the retailer or app support before locking; changes are not allowed after locking for security.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* For Others */}
          <div className="col-lg-6">
            <div className="faq-accordion wow fadeInRight mt-30" data-wow-duration="1500ms">
              <div
                style={{
                  background: "#2A4879",
                  color: "#ffffff",
                  padding: "12px 16px",
                  borderRadius: "6px",
                  textAlign: "center",
                  marginBottom: "20px",
                  fontWeight: "600",
                }}
              >
                <h4 style={{ margin: 0, color: "#ffffff" }}>For Others</h4>
              </div>
              <div className="accrodion-grp animated fadeIn faq-accrodion wow" data-wow-duration="1500ms">
                <div
                  onClick={() => openOthersQuestion(13)}
                  className={`accrodion ${othersQues === 13 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>What is the EMI Locking App?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: othersQues === 13 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          The EMI Locking App is a platform that enables secure EMI (Equated Monthly Installment) plans for purchases, locking payments to ensure timely collections.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openOthersQuestion(14)}
                  className={`accrodion ${othersQues === 14 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How does EMI Locking work?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: othersQues === 14 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Once an EMI plan is approved and locked, the payment schedule is secured, preventing defaults and ensuring consistent cash flow for sellers.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openOthersQuestion(15)}
                  className={`accrodion ${othersQues === 15 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>Who can use the EMI Locking App?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: othersQues === 15 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Distributors, retailers, and customers can use the app. Partners and investors can also inquire for collaboration opportunities.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  onClick={() => openOthersQuestion(16)}
                  className={`accrodion ${othersQues === 16 ? "active" : ""}`}
                >
                  <div className="accrodion-inner">
                    <div className="accrodion-title">
                      <h4>How to contact support?</h4>
                    </div>
                    <div
                      className="accrodion-content"
                      style={{ display: othersQues === 16 ? "block" : "none" }}
                    >
                      <div className="inner">
                        <p>
                          Reach out to our support team at kvslocker81@gmail.com or visit the contact section on our website for assistance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqHomeOne;
