export const dynamic = "force-dynamic";
import React from "react";
import CorporateGiftingTemplate from "./CorporateGiftingTemplate";

const page = async () => {
  try {
    const Response = await fetch(
      "https://ecom-admin-uat.actifyzone.com/ecom-admin-uat/api/dynamic-template",
      {
        method: "GET",
        headers: {
          "X-Tenant-ID": "26",
        },
      },
    );

    if (!Response.ok) {
      console.error("Server not connected! - Status:", Response.status);
      return (
        <div>
          <CorporateGiftingTemplate data={{}} />
        </div>
      );
    }

    const Data = await Response.json();

    return (
      <div>
        <CorporateGiftingTemplate data={Data.formJson?.[0] || {}} />
      </div>
    );
  } catch (error) {
    console.error("Server not connected!", error);

    return (
      <div>
        <CorporateGiftingTemplate data={{}} />
      </div>
    );
  }
};

export default page;
