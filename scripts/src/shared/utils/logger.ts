import fs from "fs";
import path from "path";
import { LogContext, LogStatus, MEDIA_TYPE } from "../types/general";
import { LOG_STATUSES } from "../constants/general";

const LOG_FILE_PATH = path.join(process.cwd(), "app.log");

const Logger = {
  logPopulationSuccess(ctx: Pick<LogContext, "type" | "mediaId" | "externalId" | "providerId">) {
    log(
      constructMsg({
        status: LOG_STATUSES.SUCCESS,
        type: ctx.type,
        mediaId: ctx.mediaId,
        msg: `Added ${ctx.type.toLowerCase()} with external ID ${ctx.externalId} ${ctx.providerId} to the database`,
      })
    );
  },

  logError(ctx: Pick<LogContext, "type" | "error" | "externalId" | "providerId">) {
    const errorMsg = ctx.error instanceof Error ? ctx.error.stack || ctx.error.message : String(ctx.error);

    log(
      constructMsg({
        status: LOG_STATUSES.ERROR,
        type: ctx.type,
        msg: `Failed to load ${ctx.type.toLowerCase()} with external ID ${ctx.externalId} (${ctx.providerId})`,
        error: errorMsg,
      })
    );
  },

  greetBatch(ctx: Pick<LogContext, "type" | "count">) {
    log(
      constructMsg({
        status: LOG_STATUSES.START_BATCH,
        type: ctx.type,
        msg: `Processing ${ctx.count} provided ${ctx.type.toLowerCase()}(s)`,
      })
    );
  },

  finishBatch(ctx: Pick<LogContext, "type" | "count">) {
    log(
      constructMsg({
        status: LOG_STATUSES.END_BATCH,
        type: ctx.type,
        msg: `${ctx.count} ${ctx.type.toLowerCase()}(s) processed and loaded to the DB`,
      })
    );
  },

  greetMedia(ctx: Pick<LogContext, "type" | "externalId" | "providerId">) {
    log(
      constructMsg({
        status: LOG_STATUSES.START,
        type: ctx.type,
        msg: `Starting processing ${ctx.type.toLowerCase()} with external ID: ${ctx.externalId} (${ctx.providerId})`,
      })
    );
  },

  logMediaAlreadyExists(ctx: Pick<LogContext, "type" | "externalId" | "providerId" | "mediaId">) {
    log(
      constructMsg({
        status: LOG_STATUSES.INFO,
        type: ctx.type,
        msg: `${capitalize(this.media.type)} with external ID ${ctx.externalId} (${
          ctx.providerId
        }) already exists in DB, skipping`,
        mediaId: ctx.mediaId,
      })
    );
  },

  logMediaNotExists(ctx: Pick<LogContext, "type" | "id">) {
    log(
      constructMsg({
        status: LOG_STATUSES.NOT_FOUND,
        type: ctx.type,
        msg: `No ${ctx.type} found with ID ${ctx.id}`,
      })
    );
  },

  logEpisodesSuccess(ctx: Pick<LogContext, "type" | "episodeCount" | "mediaId">) {
    log(
      constructMsg({
        status: LOG_STATUSES.SUCCESS,
        type: ctx.type,
        msg: `Added ${ctx.episodeCount} episode(s)`,
        mediaId: ctx.mediaId,
      })
    );
  },

  logUpdateSuccess(ctx: Pick<LogContext, "type" | "mediaId"> & Partial<Pick<LogContext, "episodeCount">>) {
    log(
      constructMsg({
        status: LOG_STATUSES.SUCCESS,
        type: ctx.type,
        msg: `${capitalize(ctx.type)} updated${ctx.episodeCount ? `, added ${ctx.episodeCount} episode(s)` : ""}`,
        mediaId: ctx.mediaId,
      })
    );
  },

  logEpisodesError(ctx: Pick<LogContext, "type" | "error" | "mediaId">) {
    const errorMsg = ctx.error instanceof Error ? ctx.error.stack || ctx.error.message : String(ctx.error);

    log(
      constructMsg({
        status: LOG_STATUSES.ERROR,
        type: ctx.type,
        msg: "Failed to add episodes",
        error: errorMsg,
        mediaId: ctx.mediaId,
      })
    );
  },

  logEpisodesAlreadyExist(ctx: Pick<LogContext, "type" | "mediaId">) {
    log(
      constructMsg({
        status: LOG_STATUSES.INFO,
        type: ctx.type,
        msg: "No new episodes or sources found, skipping",
        mediaId: ctx.mediaId,
      })
    );
  },

  logEpisodesAllExistButSourcesAdded(ctx: Pick<LogContext, "type" | "mediaId">) {
    log(
      constructMsg({
        status: LOG_STATUSES.SUCCESS,
        type: ctx.type,
        msg: "All episodes already exist in DB, new sources were added",
        mediaId: ctx.mediaId,
      })
    );
  },
};

function capitalize(value: string) {
  const firstLetter = value.charAt(0);

  return firstLetter.toUpperCase() + value.slice(1, value.length).toLowerCase();
}

function logToFile(message: string) {
  fs.appendFileSync(LOG_FILE_PATH, message + "\n", { encoding: "utf8" });
}

function formatDate(date: Date): string {
  return date.toISOString();
}

function log(message: string) {
  const timestamped = `[${formatDate(new Date())}] ${message}`;
  console.log(timestamped);
  logToFile(timestamped);
}

interface ConstructMsgOptions {
  status: LogStatus;
  msg: string;
  type: MEDIA_TYPE;
  mediaId?: number | string;
  error?: string;
}

function constructMsg(options: ConstructMsgOptions) {
  const mediaIdMsg = options.mediaId ? ` MEDIA ID: ${options.mediaId} |` : "";

  return `${options.status} | MEDIA TYPE: ${options.type} |${mediaIdMsg} MESSAGE: ${options.msg}${
    options.error ? `\n${options.error}` : ""
  }`;
}

export default Logger;
