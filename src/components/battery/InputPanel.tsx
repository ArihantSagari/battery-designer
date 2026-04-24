"use client";

import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

interface Props {
  capacity: string;
  setCapacity: (v: string) => void;
  material: string;
  setMaterial: (v: string) => void;
  wallType: string;
  setWallType: (v: string) => void;
  bolts: number;
  setBolts: (v: number) => void;
  sf: number;
  setSf: (v: number) => void;
}

export default function InputPanel(props: Props) {
  return (
    <div className="space-y-4">
      {/* Capacity */}
      <div>
        <label>Battery Capacity</label>
        <Select onValueChange={props.setCapacity}>
          <SelectTrigger>
            <SelectValue placeholder="Select capacity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="100Ah">100Ah</SelectItem>
            <SelectItem value="150Ah">150Ah</SelectItem>
            <SelectItem value="200Ah">200Ah</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Material */}
      <div>
        <label>Material</label>
        <Select onValueChange={props.setMaterial}>
          <SelectTrigger>
            <SelectValue placeholder="Select material" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ABS">ABS</SelectItem>
            <SelectItem value="Polycarbonate">Polycarbonate</SelectItem>
            <SelectItem value="Aluminum">Aluminum</SelectItem>
            <SelectItem value="Steel">Steel</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Wall */}
      <div>
        <label>Wall Type</label>
        <Select onValueChange={props.setWallType}>
          <SelectTrigger>
            <SelectValue placeholder="Select wall" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Concrete">Concrete</SelectItem>
            <SelectItem value="Brick">Brick</SelectItem>
            <SelectItem value="Drywall">Drywall</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Input
        type="number"
        value={props.bolts}
        onChange={(e) => props.setBolts(Number(e.target.value))}
        placeholder="Number of bolts"
      />

      <Input
        type="number"
        value={props.sf}
        onChange={(e) => props.setSf(Number(e.target.value))}
        placeholder="Safety Factor"
      />
    </div>
  );
}