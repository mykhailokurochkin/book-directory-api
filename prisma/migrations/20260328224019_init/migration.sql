-- CreateTable
CREATE TABLE "Book" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "pageCount" INTEGER,
    "publishedDate" TIMESTAMP(3),
    "thumbnailUrl" TEXT,
    "shortDescription" TEXT,
    "longDescription" TEXT,
    "status" TEXT NOT NULL DEFAULT 'PUBLISH',
    "authors" TEXT[],
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Book_pkey" PRIMARY KEY ("id")
);
