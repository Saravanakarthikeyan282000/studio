"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IndianRupee } from "lucide-react";

type CalcType = "inclusive" | "exclusive";

const GST_RATES = ["3", "5", "12", "18", "28"];

export function GstCalculator() {
  const [calcType, setCalcType] = useState<CalcType>("inclusive");
  const [amount, setAmount] = useState<string>("1000");
  const [gstRate, setGstRate] = useState<string>("18");

  const amountNum = useMemo(() => parseFloat(amount) || 0, [amount]);
  const gstRateNum = useMemo(() => parseFloat(gstRate) || 0, [gstRate]);

  const results = useMemo(() => {
    if (calcType === "inclusive") {
      const gstAmount = amountNum * (gstRateNum / 100);
      const totalAmount = amountNum + gstAmount;
      return {
        baseAmount: amountNum,
        gstAmount,
        totalAmount,
      };
    } else {
      // exclusive
      const baseAmount = amountNum / (1 + gstRateNum / 100);
      const gstAmount = amountNum - baseAmount;
      return {
        baseAmount,
        gstAmount,
        totalAmount: amountNum,
      };
    }
  }, [amountNum, gstRateNum, calcType]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-2xl bg-card">
      <CardHeader className="text-center">
        <CardTitle className="text-3xl font-bold text-primary">
          GST EasyCalc
        </CardTitle>
        <CardDescription>
          Your simple tool for GST calculations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          value={calcType}
          onValueChange={(value) => setCalcType(value as CalcType)}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="inclusive">Add GST</TabsTrigger>
            <TabsTrigger value="exclusive">Remove GST</TabsTrigger>
          </TabsList>
          
          <div className="pt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor={calcType === 'inclusive' ? 'base-amount' : 'total-amount'}>
                  {calcType === 'inclusive' ? 'Base Amount' : 'Total Amount'}
                </Label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    id={calcType === 'inclusive' ? 'base-amount' : 'total-amount'}
                    type="number"
                    placeholder="e.g., 1000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-10 text-lg font-semibold"
                    step="0.01"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gst-rate">GST Rate (%)</Label>
                <Select value={gstRate} onValueChange={setGstRate}>
                  <SelectTrigger id="gst-rate" className="text-lg">
                    <SelectValue placeholder="Select GST Rate" />
                  </SelectTrigger>
                  <SelectContent>
                    {GST_RATES.map((rate) => (
                      <SelectItem key={rate} value={rate}>
                        {rate}%
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
          </div>
        </Tabs>

        <div className="mt-8 p-6 rounded-lg bg-primary/10">
            <h3 className="text-lg font-semibold mb-4 text-primary">
              Results
            </h3>
            <div className="space-y-3 text-base sm:text-lg">
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">{calcType === 'inclusive' ? 'Base Amount' : 'Original Amount'}</span>
                    <span className="font-semibold">{formatCurrency(results.baseAmount)}</span>
                </div>
                 <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">GST ({gstRate}%)</span>
                    <span className="font-semibold">{formatCurrency(results.gstAmount)}</span>
                </div>
                 <div className="flex justify-between items-center border-t-2 border-primary/20 pt-3 mt-3">
                    <span className="font-bold text-primary">Total Amount</span>
                    <span className="font-bold text-xl sm:text-2xl text-primary">{formatCurrency(results.totalAmount)}</span>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
