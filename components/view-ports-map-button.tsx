import React from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Map } from "lucide-react";

const ViewPortsMapButton: React.FC = () => (
  <div className="flex justify-center my-6">
    <Link href="/mapping">
      <Button className="px-6 py-3 text-base font-semibold flex items-center gap-2">
        <Map className="h-5 w-5" />
        View Ports on Map
      </Button>
    </Link>
  </div>
);

export default ViewPortsMapButton;