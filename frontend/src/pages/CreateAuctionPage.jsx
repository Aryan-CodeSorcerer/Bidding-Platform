// src/pages/CreateAuctionPage.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  UploadCloud,
  Image as ImageIcon,
  Calendar,
  Clock,
  Check,
  X,
  Plus,
  Trash2,
} from "lucide-react";
import dayjs from "dayjs";

const MAX_IMAGES = 6;

function SectionCard({ id, title, subtitle, active, onToggle, children }) {
  return (
    <div className={`rounded-lg border ${active ? "ring-2 ring-indigo-500" : "border-slate-200 dark:border-slate-700"} bg-white dark:bg-slate-800 overflow-hidden`}>
      <button
        type="button"
        onClick={() => onToggle(id)}
        className="w-full text-left px-4 py-3 flex items-center justify-between"
        aria-expanded={active}
      >
        <div>
          <div className="text-sm font-semibold">{title}</div>
          {subtitle && <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtitle}</div>}
        </div>
        <div className="text-xs text-slate-500">{active ? "Editing" : "Open"}</div>
      </button>

      {active && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}

function ImagePreview({ img, idx, onRemove, onMoveLeft, onMoveRight }) {
  return (
    <div className="relative rounded overflow-hidden border">
      <img src={img.url} alt={img.name} className="w-full h-32 object-cover" />
      <div className="absolute left-2 top-2 flex gap-1">
        <button
          type="button"
          onClick={() => onMoveLeft(idx)}
          className="bg-black/40 text-white p-1 rounded"
          title="Move left"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => onMoveRight(idx)}
          className="bg-black/40 text-white p-1 rounded"
          title="Move right"
        >
          ›
        </button>
      </div>
      <button
        type="button"
        onClick={() => onRemove(idx)}
        className="absolute right-1 top-1 bg-white/80 rounded px-1 text-xs"
        title="Remove image"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

export default function CreateAuctionPage() {
  const navigate = useNavigate();
  const { register, handleSubmit, watch, setValue, formState: { errors }, trigger, getValues } = useForm({
    defaultValues: {
      title: "",
      description: "",
      category: "",
      startPrice: 0,
      reservePrice: "",
      minIncrement: 1,
      startAt: dayjs().add(1, "hour").format("YYYY-MM-DDTHH:mm"),
      endAt: dayjs().add(2, "hour").format("YYYY-MM-DDTHH:mm"),
    },
  });

  
  const [openSection, setOpenSection] = useState("basics");
  const [images, setImages] = useState([]); 
  const [submitting, setSubmitting] = useState(false);

  const values = watch();

  const onUploadImages = (files) => {
    const fArr = Array.from(files).slice(0, MAX_IMAGES - images.length);
    const items = fArr.map((f) => ({ name: f.name, url: URL.createObjectURL(f), file: f }));
    setImages((prev) => [...prev, ...items]);
  };

  const onRemoveImage = (idx) => {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  };

  const moveImage = (idx, dir) => {
    setImages((prev) => {
      const copy = [...prev];
      const to = idx + dir;
      if (to < 0 || to >= copy.length) return copy;
      const tmp = copy[to];
      copy[to] = copy[idx];
      copy[idx] = tmp;
      return copy;
    });
  };

  const onMoveLeft = (idx) => moveImage(idx, -1);
  const onMoveRight = (idx) => moveImage(idx, +1);

  
  const sectionFields = {
    basics: ["title", "description", "category"],
    pricing: ["startPrice", "minIncrement"], // reservePrice optional
    schedule: ["startAt", "endAt"],
    images: [],
    review: [] 
  };

  
  const fieldToSection = (field) => {
    for (const [section, fields] of Object.entries(sectionFields)) {
      if (fields.includes(field)) return section;
    }
    
    return "basics";
  };

  
  const sectionOrder = ["basics", "pricing", "schedule", "images", "review"];
  const goToNext = async (current) => {
    
    const fieldsToCheck = sectionFields[current] || [];
    if (fieldsToCheck.length > 0) {
      const ok = await trigger(fieldsToCheck);
      if (!ok) {
        
        const firstInvalid = Object.keys(errors)[0];
        if (firstInvalid) setOpenSection(fieldToSection(firstInvalid));
        else setOpenSection(current);
        return;
      }
    }
    const i = sectionOrder.indexOf(current);
    if (i === -1) return;
    const next = sectionOrder[Math.min(sectionOrder.length - 1, i + 1)];
    setOpenSection(next);
    // scroll into view
    const el = document.getElementById(`section-${next}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Called when form passes validation (submit)
  const onSubmit = async (data) => {
    setSubmitting(true);

    // client validation: start before end
    if (new Date(data.startAt) >= new Date(data.endAt)) {
      alert("Start time must be before end time");
      setOpenSection("schedule");
      setSubmitting(false);
      return;
    }

    // ensure at least one image
    if (images.length === 0) {
      setOpenSection("images");
      setSubmitting(false);
      return;
    }

    
    const payload = { ...data, images: images.map((i) => i.name) };
    console.log("Create auction payload (UI-only):", payload);


    setTimeout(() => {
      setSubmitting(false);
      navigate("/auctions");
    }, 900);
  };

  
  const onInvalid = (formErrors) => {
  
    const keys = Object.keys(formErrors || {});
    if (keys.length > 0) {
      const first = keys[0];
      const section = fieldToSection(first);
      setOpenSection(section);
      
      const el = document.getElementById(`section-${section}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // if no form errors but images missing
    if (images.length === 0) {
      setOpenSection("images");
      const el = document.getElementById(`section-images`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // fallback
    setOpenSection("basics");
  };

  
  const preview = useMemo(() => {
    return {
      title: values.title || "Untitled auction",
      price: values.startPrice || 0,
      current: values.startPrice || 0,
      minIncrement: values.minIncrement || 1,
      image: images[0]?.url || "",
      endAt: values.endAt,
      category: values.category || "Uncategorized",
    };
  }, [values, images]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left/center: form sections */}
      <div className="lg:col-span-2 space-y-4">
        <div id="section-basics">
          <SectionCard
            id="basics"
            title="Basics"
            subtitle="Title, short description and category"
            active={openSection === "basics"}
            onToggle={(id) => setOpenSection(openSection === id ? "" : id)}
          >
            <div className="space-y-3">
              <label className="block text-sm font-medium">Title</label>
              <input
                {...register("title", { required: true, minLength: 5 })}
                className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900"
                placeholder="e.g. Vintage Omega Seamaster"
              />
              {errors.title && <div className="text-xs text-rose-600">Title is required (min 5 characters)</div>}

              <label className="block text-sm font-medium mt-3">Short description</label>
              <textarea
                {...register("description", { required: true, minLength: 20 })}
                className="w-full rounded border px-3 py-2 h-24 bg-white dark:bg-slate-900"
                placeholder="Describe condition, included accessories, and any flaws."
              />
              {errors.description && <div className="text-xs text-rose-600">Describe the item (min 20 characters)</div>}

              <label className="block text-sm font-medium mt-3">Category</label>
              <input {...register("category", { required: true })} className="w-60 rounded border px-3 py-2 bg-white dark:bg-slate-900" placeholder="Watches" />
              {errors.category && <div className="text-xs text-rose-600">Category required</div>}

              <div className="flex items-center justify-end mt-4">
                <button type="button" onClick={() => goToNext("basics")} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-800 text-white rounded">
                  Next: Pricing
                </button>
              </div>
            </div>
          </SectionCard>
        </div>

        <div id="section-pricing">
          <SectionCard
            id="pricing"
            title="Pricing"
            subtitle="Set starting price, reserve and increment"
            active={openSection === "pricing"}
            onToggle={(id) => setOpenSection(openSection === id ? "" : id)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Start price (USD)</label>
                <input {...register("startPrice", { valueAsNumber: true, min: 0 })} type="number" className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
              </div>

              <div>
                <label className="block text-sm font-medium">Minimum increment</label>
                <input {...register("minIncrement", { valueAsNumber: true, min: 1 })} type="number" className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium">Reserve price (optional)</label>
                <input {...register("reservePrice", { valueAsNumber: true })} type="number" className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
                <div className="text-xs text-slate-500 mt-1">If set, bids below this amount will not meet reserve.</div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="text-xs text-slate-500">Tip: Show the starting price prominently in your title/description to attract bidders.</div>
              <div>
                <button type="button" onClick={() => setOpenSection("basics")} className="px-3 py-2 mr-2 rounded border">Back</button>
                <button type="button" onClick={() => goToNext("pricing")} className="px-4 py-2 bg-indigo-800 text-white rounded">Next: Schedule</button>
              </div>
            </div>
          </SectionCard>
        </div>

        <div id="section-schedule">
          <SectionCard
            id="schedule"
            title="Schedule"
            subtitle="When the auction starts and ends"
            active={openSection === "schedule"}
            onToggle={(id) => setOpenSection(openSection === id ? "" : id)}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium">Start time </label>
                <input {...register("startAt")} type="datetime-local" className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-600"  />
                
                <div className="text-xs text-slate-500 mt-1">Default: starts in 1 hour</div>
              </div>

              <div>
                <label className="block text-sm font-medium">End time</label>
                <input {...register("endAt")} type="datetime-local" className="w-full rounded border px-3 py-2 bg-white dark:bg-slate-900" />
                <div className="text-xs text-slate-500 mt-1">Choose an appropriate duration — longer auctions attract more bidders.</div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="text-xs text-slate-500">Tip: Consider peak hours for your audience when choosing end time.</div>
              <div>
                <button type="button" onClick={() => setOpenSection("pricing")} className="px-3 py-2 mr-2 rounded border">Back</button>
                <button type="button" onClick={() => goToNext("schedule")} className="px-4 py-2 bg-indigo-800 text-white rounded">Next: Images</button>
              </div>
            </div>
          </SectionCard>
        </div>

        <div id="section-images">
          <SectionCard
            id="images"
            title="Images"
            subtitle="Upload high-quality images (max 6)"
            active={openSection === "images"}
            onToggle={(id) => setOpenSection(openSection === id ? "" : id)}
          >
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 px-3 py-2 rounded bg-slate-600 cursor-pointer">
                  <UploadCloud size={16} />
                  <span className="text-sm">Upload images</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => onUploadImages(e.target.files)}
                    className="hidden"
                  />
                </label>

                <div className="text-sm text-slate-500">You can add up to {MAX_IMAGES} images. First image will be the cover.</div>
              </div>

              {images.length > 0 ? (
                <div className="grid grid-cols-3 gap-3">
                  {images.map((img, idx) => (
                    <ImagePreview
                      key={idx}
                      img={img}
                      idx={idx}
                      onRemove={onRemoveImage}
                      onMoveLeft={onMoveLeft}
                      onMoveRight={onMoveRight}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded border border-dashed border-slate-200 dark:border-slate-700 p-6 text-center text-sm text-slate-500">
                  <ImageIcon size={28} className="mx-auto mb-2" />
                  Drop images here or click upload to add photos of your item.
                </div>
              )}

              <div className="flex items-center justify-between mt-4">
                <div className="text-xs text-slate-500">Pro tip: show close-ups and any flaws clearly — transparency builds trust.</div>
                <div>
                  <button type="button" onClick={() => setOpenSection("schedule")} className="px-3 py-2 mr-2 rounded border">Back</button>
                  <button type="button" onClick={() => goToNext("images")} className="px-4 py-2 bg-indigo-800 text-white rounded">Next: Review</button>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>

        <div id="section-review">
          <SectionCard
            id="review"
            title="Review & Publish"
            subtitle="Preview your auction and publish when ready"
            active={openSection === "review"}
            onToggle={(id) => setOpenSection(openSection === id ? "" : id)}
          >
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-900 rounded p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold">{preview.title}</div>
                    <div className="text-xs text-slate-500 mt-1">{preview.category} • Starts: {dayjs(values.startAt).format("MMM D, YYYY h:mm A")}</div>
                    <div className="text-xs text-slate-500 mt-1">Ends: {dayjs(values.endAt).format("MMM D, YYYY h:mm A")}</div>
                    <div className="text-sm font-semibold mt-3">${preview.current}</div>
                  </div>

                  <div className="w-28 h-20 bg-slate-200 rounded overflow-hidden">
                    {preview.image ? <img src={preview.image} alt="preview" className="w-full h-full object-cover" /> : <div className="flex items-center justify-center h-full text-slate-500">No image</div>}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <input type="checkbox" id="confirm" className="rounded" />
                <label htmlFor="confirm" className="text-sm text-slate-700 dark:text-slate-200">I confirm the information above is accurate and I agree to the terms.</label>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-xs text-slate-500">When you publish the auction becomes visible to buyers at the start time.</div>
                <div>
                  <button type="button" onClick={() => setOpenSection("images")} className="px-3 py-2 mr-2 rounded border">Back</button>
                  <button onClick={handleSubmit(onSubmit, onInvalid)} disabled={submitting} className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-800 text-white rounded">
                    {submitting ? "Publishing..." : <>
                      <Check size={14} /> Publish Auction
                    </>}
                  </button>
                </div>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Right: live preview */}
      <aside className="hidden lg:block">
        <div className="sticky top-6 space-y-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4">
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 bg-slate-100 rounded overflow-hidden">
                {preview.image ? <img src={preview.image} alt="cover" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-slate-400"><ImageIcon /></div>}
              </div>

              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{preview.title}</div>
                <div className="text-xs text-slate-500 mt-1">{preview.category}</div>
                <div className="text-xs text-slate-500 mt-2">Ends: {dayjs(preview.endAt).fromNow()}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs text-slate-500">Starting price</div>
              <div className="text-xl font-semibold mt-1">${preview.price}</div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <div className="text-xs text-slate-500">Min increment</div>
              <div className="text-sm font-medium ml-2">${preview.minIncrement}</div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button className="px-3 py-2 rounded border text-sm">Preview</button>
              <button className="px-3 py-2 rounded border text-sm">Share</button>
            </div>
          </div>

          
        </div>
      </aside>
    </div>
  );
}
